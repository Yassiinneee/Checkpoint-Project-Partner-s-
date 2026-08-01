import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from "@google/genai";
import { body, validationResult } from 'express-validator';
import xss from 'xss-clean';
import bcrypt from 'bcryptjs';
import axios from 'axios';
import mongoose from 'mongoose';
import Redis from 'ioredis';

// Load environment configurations
dotenv.config();

const getAppDirname = () => {
  if (typeof __dirname !== 'undefined') return __dirname;
  try {
    return path.dirname(fileURLToPath(import.meta.url));
  } catch {
    return process.cwd();
  }
};
const appDir = getAppDirname();

const app = express();
const PORT = 3000;

app.use(express.json());

// XSS Protection middleware to sanitize user inputs
app.use(xss());

// Lazy-initialize GoogleGenAI client to prevent crashing on boot when the key is missing
let aiClient = null;

function getGeminiClient() {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required by the server but is not configured.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Security & Password Helper Endpoint using bcryptjs
app.post('/api/auth/hash-preview', [
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  body('email').isEmail().normalizeEmail().withMessage('Must provide a valid email')
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { password, email } = req.body;
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    return res.json({
      success: true,
      email,
      hashedPassword,
      saltRounds: 10,
      verifiedXSSProtection: true
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// MongoDB Mongoose Schema Test & Validation Endpoint
app.post('/api/db/mongodb-test', [
  body('collectionName').trim().notEmpty().withMessage('Collection name is required').escape(),
  body('sampleData').isObject().withMessage('Sample data must be a valid JSON object')
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { collectionName, sampleData } = req.body;

    // Create a dynamic Mongoose Schema instance to validate data structure
    const schemaFields = {};
    Object.keys(sampleData).forEach(key => {
      const val = sampleData[key];
      if (typeof val === 'number') schemaFields[key] = Number;
      else if (typeof val === 'boolean') schemaFields[key] = Boolean;
      else if (Array.isArray(val)) schemaFields[key] = Array;
      else schemaFields[key] = String;
    });

    const testSchema = new mongoose.Schema(schemaFields, { timestamps: true });
    const DummyModel = mongoose.models[collectionName] || mongoose.model(collectionName, testSchema);
    const testDoc = new DummyModel(sampleData);

    // Validate using Mongoose built-in validator
    const validationError = testDoc.validateSync();
    
    // Check connection state
    const readyStateMap = { 0: 'disconnected', 1: 'connected', 2: 'connecting', 3: 'disconnecting' };
    const connectionState = readyStateMap[mongoose.connection.readyState] || 'unknown';

    return res.json({
      success: !validationError,
      engine: "MongoDB + Mongoose ORM",
      connectionState,
      validatedDocument: testDoc.toObject(),
      schemaFields: Object.keys(schemaFields),
      validationMessage: validationError ? validationError.message : "Mongoose Document schema validation passed successfully"
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// Redis (ioredis) Cache Simulator & Key Test Endpoint
app.post('/api/cache/redis-test', [
  body('key').trim().notEmpty().withMessage('Redis key is required').escape(),
  body('value').trim().notEmpty().withMessage('Redis value is required').escape(),
  body('ttl').optional().isInt({ min: 1 }).withMessage('TTL must be a positive integer')
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { key, value, ttl = 3600 } = req.body;
    let redisConnected = false;
    let cachedValue = value;
    let redisStatus = "simulated";

    // Attempt connecting if REDIS_URL exists
    if (process.env.REDIS_URL) {
      const client = new Redis(process.env.REDIS_URL, {
        lazyConnect: true,
        maxRetriesPerRequest: 0,
        enableOfflineQueue: false,
        connectTimeout: 800,
        retryStrategy: () => null
      });

      // Attach error listener to prevent Node.js unhandled EventEmitter error crash
      client.on('error', () => {
        // Silently handle error event when Redis daemon is absent
      });

      try {
        await client.connect();
        await client.set(key, value, 'EX', ttl);
        const val = await client.get(key);
        if (val !== null) cachedValue = val;
        redisConnected = true;
        redisStatus = "active_connection";
        await client.quit();
      } catch {
        redisStatus = "connection_fallback_simulated";
        try { client.disconnect(); } catch {}
      }
    }

    return res.json({
      success: true,
      engine: "Redis (ioredis)",
      key,
      value: cachedValue,
      ttlSeconds: ttl,
      status: redisStatus,
      isRealConnection: redisConnected,
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// 1. Project Generation Endpoint with express-validator
app.post('/api/project/generate', [
  body('name').trim().notEmpty().withMessage('Project name is required').escape(),
  body('description').trim().notEmpty().withMessage('Project description is required').escape(),
  body('stack').optional().trim().escape(),
  body('customFeatures').optional().trim().escape()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array().map(e => e.msg).join(', ') });
  }

  try {
    const { name, description, stack, customFeatures } = req.body;

    const ai = getGeminiClient();
    
    const prompt = `
      You are an expert systems architect and database design authority.
      Create a comprehensive, production-ready full-stack software architecture blueprint, database schema design, environments template, and interactive step-by-step deployment and coding roadmap for the following project request.
      
      Project Details:
      - Project Name: "${name}"
      - Intended Scope & Purpose: "${description}"
      - Tech Stack: "${stack || "MERN (React, Node, Express, MongoDB)"}"
      - Custom Targeted Features / Goals: "${customFeatures || "Standard CRUD architecture with JWT authentication, clean error handling, express-validator rules, xss-clean protection, bcryptjs password security, axios integration, and robust routing."}"
      
      Ensure your recommendations represent high-quality design principles:
      - Proper resource-based REST or GraphQL designs.
      - Fully detailed entities/documents with proper relationship constraints (e.g., indexes, referencing, types).
      - Actionable step-by-step coding checklist divided into clear stages resembling standard engineering lifecycles.
      - Include security best practices like bcrypt password hashing, express-validator schema rules, xss-clean sanitization, and axios HTTP client calls.
      - Return a beautiful, professional, and visually attractive system concept.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a master Software Architect who outputs structured fullstack roadmap proposals exclusively in JSON format based on the response schema provided.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            projectName: { type: Type.STRING },
            projectDescription: { type: Type.STRING },
            stackTheme: { 
              type: Type.STRING, 
              description: "Suggest a beautiful design system style name (e.g., 'Modern Emerald', 'Nordic Terminal', 'Deep Slate', 'Ocean Coral')" 
            },
            summary: { type: Type.STRING, description: "Professional visual summary of the architecture and modular boundaries." },
            databaseSchema: {
              type: Type.OBJECT,
              properties: {
                databaseType: { type: Type.STRING, description: "e.g., MongoDB, PostgreSQL, SQLite, Firestore" },
                entities: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      name: { type: Type.STRING, description: "Collection or Table name" },
                      description: { type: Type.STRING },
                      fields: {
                        type: Type.ARRAY,
                        items: {
                          type: Type.OBJECT,
                          properties: {
                            name: { type: Type.STRING },
                            type: { type: Type.STRING, description: "e.g., ObjectId, String, Number, DateTime, Array<ObjectId>" },
                            required: { type: Type.BOOLEAN },
                            description: { type: Type.STRING }
                          },
                          required: ["name", "type", "required", "description"]
                        }
                      },
                      relations: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING }
                      }
                    },
                    required: ["name", "description", "fields", "relations"]
                  }
                }
              },
              required: ["databaseType", "entities"]
            },
            apiEndpoints: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  method: { type: Type.STRING, description: "GET, POST, PUT, DELETE, PATCH" },
                  path: { type: Type.STRING },
                  description: { type: Type.STRING },
                  requestBody: { type: Type.STRING, description: "JSON format sample or 'None'" },
                  responsePayload: { type: Type.STRING, description: "JSON format sample of expected output" }
                },
                required: ["method", "path", "description", "requestBody", "responsePayload"]
              }
            },
            roadmapStages: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  stageTitle: { type: Type.STRING, description: "Stage title, e.g., 'Step 1: DB Schema Setup', 'Step 2: API Route controllers'" },
                  stageDescription: { type: Type.STRING },
                  tasks: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.STRING, description: "Short alphanumeric task ID, e.g., 't1', 't2'" },
                        title: { type: Type.STRING },
                        description: { type: Type.STRING },
                        difficulty: { type: Type.STRING, description: "Easy, Medium, Hard" },
                        filesInvolved: {
                          type: Type.ARRAY,
                          items: { type: Type.STRING }
                        }
                      },
                      required: ["id", "title", "description", "difficulty", "filesInvolved"]
                    }
                  }
                },
                required: ["stageTitle", "stageDescription", "tasks"]
              }
            },
            environmentVariables: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  key: { type: Type.STRING },
                  defaultValue: { type: Type.STRING },
                  description: { type: Type.STRING },
                  isSecret: { type: Type.BOOLEAN }
                },
                required: ["key", "defaultValue", "description", "isSecret"]
              }
            }
          },
          required: ["projectName", "projectDescription", "stackTheme", "summary", "databaseSchema", "apiEndpoints", "roadmapStages", "environmentVariables"]
        }
      }
    });

    const outputText = response.text || "{}";
    const parsedData = JSON.parse(outputText);
    return res.json(parsedData);

  } catch (error) {
    console.error("Error generating roadmap:", error);
    return res.status(500).json({ error: error.message || "Failed to generate project specifications." });
  }
});

// 2. Boilerplate Code Generation Endpoint with express-validator
app.post('/api/project/generate-boilerplate', [
  body('taskTitle').trim().notEmpty().withMessage('Task title is required').escape(),
  body('projectName').optional().trim().escape(),
  body('description').optional().trim().escape(),
  body('stack').optional().trim().escape(),
  body('language').optional().trim().escape()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array().map(e => e.msg).join(', ') });
  }

  try {
    const { projectName, taskTitle, description, filesInvolved, stack, language } = req.body;

    const ai = getGeminiClient();

    const prompt = `
      You are an expert full-stack principal software developer.
      Write elegant, production-ready, highly modular code boilerplate for the following specific development task:
      
      Context details:
      - Project: "${projectName || "Development App"}"
      - Task Title: "${taskTitle}"
      - Task Details/Description: "${description || "Write modular implementation code."}"
      - Target Stack / Libraries: "${stack || "MERN (Express, React, MongoDB)"}"
      - Language: "${language || "JavaScript"}"
      - Target file names listed: "${(filesInvolved || []).join(", ") || "Component or Controller file"}"
      
      Requirements for the output:
      1. Write clean, complete, robust JavaScript code. Include modern packages like axios for HTTP requests, express-validator for route sanitization/validation, bcryptjs for password hashing, and xss-clean for security where relevant.
      2. Include thorough error boundaries, try-catch loops, and professional JSDoc metadata.
      3. Format with clean code blocks, clear folder explanations, and brief comments explaining how to use it.
      
      Respond directly in a clean Markdown document layout.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a senior fullstack engineer. Write crisp, high-quality, real implementation code using JavaScript, Express, Axios, Bcryptjs, Express-Validator, and XSS sanitization. Respond directly in fine-tuned and precise markdown blocks.",
        temperature: 0.1
      }
    });

    return res.json({ markdown: response.text });

  } catch (error) {
    console.error("Error generating boilerplate code:", error);
    return res.status(500).json({ error: error.message || "Failed to create code boilerplate." });
  }
});

// 3. Step-by-Step Roadmap Wizard Endpoint with express-validator
app.post('/api/roadmap/wizard-generate', [
  body('goal').trim().notEmpty().withMessage('Project goal is required').escape(),
  body('projectName').optional().trim().escape(),
  body('stack').optional().trim().escape(),
  body('complexity').optional().trim().escape(),
  body('priorities').optional().isArray()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array().map(e => e.msg).join(', ') });
  }

  try {
    const { goal, projectName, stack = "MERN", complexity = "MVP", priorities = [] } = req.body;

    const ai = getGeminiClient();

    const prompt = `
      You are an agile technical project manager and software architect wizard.
      Generate a precise, step-by-step sequential development task roadmap for a software project based on the user's specific project goal and technical parameters.

      User Input:
      - Project Goal: "${goal}"
      - Project Title: "${projectName || "Custom Goal Project"}"
      - Target Stack: "${stack}"
      - Target Complexity Level: "${complexity}"
      - Key Engineering Priorities: "${priorities.join(", ") || "Clean Architecture, Security, Testing"}"

      Break down the goal into 4 to 6 logical sequential development stages (e.g., "Stage 1: Environment & Foundational Setup", "Stage 2: Database Schema & Auth API", etc.).
      Inside each stage, provide 2 to 4 concrete, actionable development tasks. Each task must have a unique ID (e.g., 'w_t1', 'w_t2'), clear title, detailed description, estimated effort (e.g., "1-2 hours", "30 mins"), difficulty ("Easy", "Medium", "Hard"), and relevant target files.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are an expert Agile Software Engineering Manager. Output structured step-by-step roadmap task sequences strictly in JSON matching the schema.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            projectName: { type: Type.STRING },
            projectDescription: { type: Type.STRING },
            summary: { type: Type.STRING },
            estimatedTotalTime: { type: Type.STRING },
            roadmapStages: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  stageTitle: { type: Type.STRING },
                  stageDescription: { type: Type.STRING },
                  tasks: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.STRING },
                        title: { type: Type.STRING },
                        description: { type: Type.STRING },
                        difficulty: { type: Type.STRING },
                        estimatedTime: { type: Type.STRING },
                        filesInvolved: {
                          type: Type.ARRAY,
                          items: { type: Type.STRING }
                        }
                      },
                      required: ["id", "title", "description", "difficulty", "estimatedTime", "filesInvolved"]
                    }
                  }
                },
                required: ["stageTitle", "stageDescription", "tasks"]
              }
            }
          },
          required: ["projectName", "projectDescription", "summary", "estimatedTotalTime", "roadmapStages"]
        }
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    return res.json(parsed);

  } catch (error) {
    console.error("Error generating roadmap wizard:", error);
    return res.status(500).json({ error: error.message || "Failed to generate roadmap task sequence." });
  }
});

// 4. Serve Compiled Front-end Static Files
const staticPath = fs.existsSync(path.join(appDir, 'dist'))
  ? path.join(appDir, 'dist')
  : (fs.existsSync(path.join(appDir, 'index.html')) ? appDir : path.join(process.cwd(), 'dist'));

app.use(express.static(staticPath));

// 4. Wildcard Routing to Support Client-side SPAs
app.get('*', (req, res) => {
  res.sendFile(path.join(staticPath, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`[Developer.Console Server] Running on http://localhost:${PORT}`);
});

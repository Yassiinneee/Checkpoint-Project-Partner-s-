import React, { useState, useEffect } from "react";
import axios from "axios";
import { SAMPLE_PROJECTS } from "./data";
import { DbVisualizer } from "./components/DbVisualizer";
import { ApiTable } from "./components/ApiTable";
import { BoilerplateConsole } from "./components/BoilerplateConsole";
import { MonitoringConsole } from "./components/MonitoringConsole";
import RoadmapWizardModal from "./components/RoadmapWizardModal";
import { 
  Sparkles, 
  Terminal, 
  ListChecks, 
  Database, 
  Globe, 
  Variable, 
  CheckCircle, 
  ChevronRight, 
  Loader2, 
  Copy, 
  Check, 
  Circle, 
  Info,
  ShieldCheck,
  Lock,
  KeyRound,
  Shield,
  Zap,
  Server,
  Sun,
  Moon,
  Wand2
} from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

export default function App() {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("devarch_theme") || "dark";
  });

  useEffect(() => {
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(theme);
    localStorage.setItem("devarch_theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === "dark" ? "light" : "dark"));
  };

  const [activeProject, setActiveProject] = useState(() => {
    try {
      const saved = localStorage.getItem("devarch_saved_wizard_roadmap");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.spec) return parsed.spec;
      }
    } catch (e) {}
    return SAMPLE_PROJECTS[0].spec;
  });

  const [completedTasks, setCompletedTasks] = useState(() => {
    try {
      const saved = localStorage.getItem("devarch_saved_wizard_roadmap");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.completions) return parsed.completions;
      }
    } catch (e) {}
    return {
      "t1": true,
      "t4": true,
    };
  });

  const [isWizardOpen, setIsWizardOpen] = useState(false);

  const handleApplyRoadmapFromWizard = (newSpec, completions) => {
    setActiveProject(newSpec);
    setCompletedTasks(completions || {});
    setActiveTab("roadmap");
  };

  // Client Inputs state 
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [stack, setStack] = useState("MERN (MongoDB, Express, React, Node)");
  const [customFeatures, setCustomFeatures] = useState("");

  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState(null);

  // Security test suite state (Axios, BcryptJS, Express-Validator, XSS-Clean)
  const [secEmail, setSecEmail] = useState("developer@domain.com");
  const [secPassword, setSecPassword] = useState("SuperSecure123!");
  const [secLoading, setSecLoading] = useState(false);
  const [secResult, setSecResult] = useState(null);
  const [secError, setSecError] = useState(null);

  // MongoDB (Mongoose ORM) test state
  const [mongoCollection, setMongoCollection] = useState("Users");
  const [mongoSampleJson, setMongoSampleJson] = useState('{\n  "username": "alex_dev",\n  "role": "admin",\n  "loginAttempts": 3,\n  "isActive": true\n}');
  const [mongoLoading, setMongoLoading] = useState(false);
  const [mongoResult, setMongoResult] = useState(null);
  const [mongoError, setMongoError] = useState(null);

  // Redis (ioredis) test state
  const [redisKey, setRedisKey] = useState("user:session:102");
  const [redisValue, setRedisValue] = useState('{"userId": "102", "role": "admin"}');
  const [redisTtl, setRedisTtl] = useState(3600);
  const [redisLoading, setRedisLoading] = useState(false);
  const [redisResult, setRedisResult] = useState(null);
  const [redisError, setRedisError] = useState(null);

  // Boilerplate console states
  const [activeTaskBoilerplate, setActiveTaskBoilerplate] = useState(null);
  const [draftingBoilerplate, setDraftingBoilerplate] = useState(null);

  // Tab State
  const [activeTab, setActiveTab] = useState("roadmap");
  
  // Monitoring and high-fidelity interaction state
  const [isMonitorOpen, setIsMonitorOpen] = useState(false);
  const [highlightSidebarPreset, setHighlightSidebarPreset] = useState(false);

  // Set mounted true to bypass SSR with Recharts
  useEffect(() => {
    setMounted(true);
  }, []);

  // Click scroll logic
  const handleProjectsClick = () => {
    const el = document.getElementById("blueprints-preset-card");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setHighlightSidebarPreset(true);
      setTimeout(() => setHighlightSidebarPreset(false), 2400);
    }
  };

  const handleArchitectureClick = () => {
    setActiveTab("database");
    setTimeout(() => {
      const el = document.getElementById("workspace-tabs-anchor");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  const handleMonitoringClick = () => {
    setIsMonitorOpen(true);
  };
  
  // Copy state for env vars
  const [envCopied, setEnvCopied] = useState(false);

  // Auto pre-fill values when preset templates are selected
  const handleLoadPreset = (spec) => {
    setActiveProject(spec);
    // Reset completed states and pre-fill some metrics
    setCompletedTasks({
      "t1": true,
      "t4": true,
    });
    setErrorMsg(null);
  };

  // Test Security Handler using Axios + BcryptJS + express-validator + XSS protection
  const handleTestSecurity = async (e) => {
    e.preventDefault();
    setSecLoading(true);
    setSecError(null);
    setSecResult(null);

    try {
      const res = await axios.post("/api/auth/hash-preview", {
        email: secEmail,
        password: secPassword
      });

      setSecResult(res.data);
    } catch (err) {
      const msg = err.response?.data?.errors 
        ? err.response.data.errors.map(e => e.msg).join(", ")
        : (err.response?.data?.error || err.message);
      setSecError(msg);
    } finally {
      setSecLoading(false);
    }
  };

  // Test MongoDB Mongoose Schema Validator
  const handleTestMongo = async (e) => {
    e.preventDefault();
    setMongoLoading(true);
    setMongoError(null);
    setMongoResult(null);

    try {
      const parsedSample = JSON.parse(mongoSampleJson);
      const res = await axios.post("/api/db/mongodb-test", {
        collectionName: mongoCollection,
        sampleData: parsedSample
      });
      setMongoResult(res.data);
    } catch (err) {
      const msg = err.response?.data?.errors 
        ? err.response.data.errors.map(e => e.msg).join(", ")
        : (err.response?.data?.error || err.message);
      setMongoError(msg);
    } finally {
      setMongoLoading(false);
    }
  };

  // Test Redis ioredis Cache Engine
  const handleTestRedis = async (e) => {
    e.preventDefault();
    setRedisLoading(true);
    setRedisError(null);
    setRedisResult(null);

    try {
      const res = await axios.post("/api/cache/redis-test", {
        key: redisKey,
        value: redisValue,
        ttl: parseInt(redisTtl, 10) || 3600
      });
      setRedisResult(res.data);
    } catch (err) {
      const msg = err.response?.data?.errors 
        ? err.response.data.errors.map(e => e.msg).join(", ")
        : (err.response?.data?.error || err.message);
      setRedisError(msg);
    } finally {
      setRedisLoading(false);
    }
  };

  // 1. Core Generator API Connection (Using Axios)
  const handleGenerateProject = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    setLoading(true);
    setErrorMsg(null);
    setStatusMessage("Reaching out to system architectures...");

    // Progressive visual steps
    const statusSteps = [
      "Consulting software paradigm matrices...",
      "Defining normalized relational node-links...",
      "Drafting granular step-by-step roadmaps...",
      "Forming client-backend connection endpoints...",
      "Constructing custom dotenv templates..."
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < statusSteps.length - 1) {
        currentStep++;
        setStatusMessage(statusSteps[currentStep]);
      }
    }, 1800);

    try {
      const res = await axios.post("/api/project/generate", {
        name,
        description,
        stack,
        customFeatures
      });

      clearInterval(interval);

      const freshBlueprint = res.data;
      setActiveProject(freshBlueprint);
      
      // Clear completions for new project
      setCompletedTasks({});
      
      // Add custom visual pre-fills
      setName("");
      setDescription("");
      setCustomFeatures("");

    } catch (err) {
      clearInterval(interval);
      console.error(err);
      const msg = err.response?.data?.error || err.message || "Something went wrong while formulating the system blueprint.";
      setErrorMsg(msg);
    } finally {
      setLoading(false);
      setStatusMessage("");
    }
  };

  // 2. Click-to-Generate Boilerplate Handler (Using Axios)
  const handleGenerateBoilerplateForTask = async (task) => {
    if (draftingBoilerplate) return;

    setDraftingBoilerplate(task.id);
    setErrorMsg(null);

    try {
      const res = await axios.post("/api/project/generate-boilerplate", {
        projectName: activeProject.projectName,
        taskTitle: task.title,
        description: task.description,
        filesInvolved: task.filesInvolved,
        stack: activeProject.databaseSchema.databaseType + " + " + activeProject.projectName,
        language: "JavaScript"
      });

      const data = res.data;
      setActiveTaskBoilerplate({
        markdown: data.markdown,
        taskTitle: task.title,
        filesInvolved: task.filesInvolved
      });

    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.error || err.message || "Failed to spawn custom boilerplate template.";
      setErrorMsg(msg);
    } finally {
      setDraftingBoilerplate(null);
    }
  };

  // Count Tasks metrics
  const totalTasks = activeProject.roadmapStages.reduce((sum, stage) => sum + stage.tasks.length, 0);
  const completedCount = activeProject.roadmapStages.reduce((sum, stage) => {
    return sum + stage.tasks.filter(t => completedTasks[t.id]).length;
  }, 0);
  
  const completionPercent = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

  // Toggle Single Task checked completion
  const handleToggleTask = (id) => {
    setCompletedTasks(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Build dotenv string helper
  const envTextContent = activeProject.environmentVariables.map(
    env => `# ${env.description}\n${env.key}=${env.defaultValue}`
  ).join("\n\n");

  const copyEnvToClipboard = () => {
    navigator.clipboard.writeText(envTextContent);
    setEnvCopied(true);
    setTimeout(() => setEnvCopied(false), 2000);
  };

  // Theme support: Emerald VS Oceanic VS Royal Blue
  const getThemeColorClass = () => {
    const theme = activeProject.stackTheme.toLowerCase();
    if (theme.includes("emerald") || theme.includes("green")) {
      return {
        accent: "emerald",
        badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        progress: "bg-emerald-500",
        ring: "ring-emerald-500/30",
        border: "border-emerald-500/25",
        btn: "bg-emerald-600 hover:bg-emerald-500 text-white"
      };
    }
    if (theme.includes("terminal") || theme.includes("nordic") || theme.includes("indigo") || theme.includes("modern")) {
      return {
        accent: "blue",
        badge: "bg-blue-500/10 text-blue-400 border-blue-500/20",
        progress: "bg-blue-600",
        ring: "ring-blue-600/30",
        border: "border-blue-500/25",
        btn: "accent-gradient hover:opacity-90 text-white"
      };
    }
    return {
      accent: "slate",
      badge: "bg-zinc-805 text-zinc-300 border-zinc-700/60",
      progress: "bg-zinc-500",
      ring: "ring-zinc-650",
      border: "border-zinc-800",
      btn: "bg-zinc-800 hover:bg-zinc-700 text-zinc-200"
    };
  };

  const themeColors = getThemeColorClass();

  // Recharts completion dataset
  const chartData = [
    { name: "Completed", value: completedCount, color: "#06b6d4" },
    { name: "In Progress", value: totalTasks - completedCount, color: "#27272a" }
  ];

  return (
    <div className="bg-[#09090b] min-h-screen text-zinc-100 font-sans selection:bg-blue-900/40 select-none pb-20 overflow-x-hidden antialiased">
      {/* 1. Header Navigation banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sticky top-0 z-40">
        <nav className="glass-panel rounded-2xl h-16 flex items-center justify-between px-6 bg-zinc-950/40 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg accent-gradient flex items-center justify-center text-white shadow-lg font-bold text-sm">
              D
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="font-sans font-semibold tracking-tight text-base text-zinc-100">Developer.Console</span>
                <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/20 ml-2 uppercase tracking-widest font-mono">JS Edition</span>
              </div>
              <p className="text-[10px] text-zinc-500">Design systems, visual schemas, and checklist roadmaps instantly</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex gap-6 text-xs font-semibold text-zinc-400">
              <button
                onClick={handleProjectsClick}
                className="hover:text-zinc-100 transition-colors cursor-pointer font-semibold bg-transparent border-none outline-none p-0"
              >
                Projects
              </button>
              <button
                onClick={handleArchitectureClick}
                className="hover:text-zinc-100 transition-colors cursor-pointer font-semibold bg-transparent border-none outline-none p-0"
              >
                Architecture
              </button>
              <button
                onClick={handleMonitoringClick}
                className="hover:text-zinc-100 transition-colors cursor-pointer font-semibold bg-transparent border-none outline-none p-0 flex items-center gap-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse inline-block" />
                Monitoring
              </button>
              <button
                onClick={() => setIsWizardOpen(true)}
                className="text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer font-bold bg-cyan-500/10 hover:bg-cyan-500/20 px-2.5 py-1 rounded-lg border border-cyan-500/30 flex items-center gap-1.5"
              >
                <Wand2 className="w-3.5 h-3.5 text-cyan-400" />
                <span>AI Roadmap Wizard</span>
              </button>
            </div>
            <div className="h-4 w-[1px] bg-zinc-800 hidden md:block" />

            {/* Light / Dark Mode Toggle Button */}
            <button
              onClick={toggleTheme}
              className="px-3 py-1.5 rounded-xl bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-700/60 text-zinc-200 hover:text-white transition-all duration-200 flex items-center gap-2 text-xs cursor-pointer shadow-sm select-none"
              title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === "dark" ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span className="font-mono text-[11px] font-medium">Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-blue-500" />
                  <span className="font-mono text-[11px] font-medium text-slate-800">Dark</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-3">
              <span className="text-xxs text-zinc-505 font-mono hidden sm:inline">yassineXklt</span>
              <div className="h-2 w-2 rounded-full bg-emerald-505 shadow-[0_0_8px_rgba(16,185,129,0.6)] animate-pulse"></div>
            </div>
          </div>
        </nav>
      </div>

      {/* Main content grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        
        {/* Error notification banner */}
        {errorMsg && (
          <div className="mb-6 p-4 bg-red-950/40 border border-red-500/30 rounded-xl flex items-start gap-4 text-sm text-red-200 animate-slideUp">
            <Info className="w-5 h-5 shrink-0 text-red-400 mt-0.5" />
            <div>
              <strong className="font-semibold">Generation Blocked:</strong> {errorMsg}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT SIDEBAR: Project creator & templates */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Project Creator Form */}
            <div className="glass-panel rounded-3xl p-6 relative overflow-hidden backdrop-blur-md">
              <div className="absolute top-0 left-0 right-0 h-1 shimmer" />
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-blue-400 animate-pulse shrink-0" />
                <h2 className="font-extrabold text-zinc-200 text-xs tracking-widest uppercase">Architect New Project</h2>
              </div>

              <form onSubmit={handleGenerateProject} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-zinc-505 uppercase tracking-widest mb-1.5 font-mono">Project Concept Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., E-Learning Classroom Portal"
                    className="w-full px-4 py-2.5 bg-zinc-900/50 border border-zinc-800 focus:border-zinc-700/80 rounded-xl text-xs outline-none text-zinc-100 font-semibold focus:ring-1 focus:ring-zinc-700 placeholder-zinc-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-zinc-505 uppercase tracking-widest mb-1.5 font-mono">Scope & Functional Purpose</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe what users can do, key workflows, auth mechanics details, etc."
                    rows={3}
                    className="w-full px-4 py-2.5 bg-zinc-900/50 border border-zinc-800 focus:border-zinc-700/80 rounded-xl text-xs outline-none text-zinc-100 leading-relaxed focus:ring-1 focus:ring-zinc-700 placeholder-zinc-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-zinc-505 uppercase tracking-widest mb-1.5 font-mono">Target Development Tech Stack</label>
                  <select
                    value={stack}
                    onChange={(e) => setStack(e.target.value)}
                    className="w-full px-3 py-2.5 bg-zinc-900/50 border border-zinc-800 focus:border-zinc-700/85 rounded-xl text-xs outline-none text-zinc-200 font-semibold focus:ring-1 focus:ring-zinc-700"
                  >
                    <option className="bg-zinc-955 text-zinc-200">MERN (MongoDB, Express, React, Node)</option>
                    <option className="bg-zinc-955 text-zinc-200">PERN (PostgreSQL, Express, React, Node)</option>
                    <option className="bg-zinc-955 text-zinc-200">SaaS Setup (Next.js, Tailwind, Postgres, Prisma)</option>
                    <option className="bg-zinc-955 text-zinc-200">Serverless Applet (React, Firebase, Firestore)</option>
                    <option className="bg-zinc-955 text-zinc-200">Mobile App Backend (React Native, Express, SQLite)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-zinc-505 uppercase tracking-widest mb-1.5 font-mono">Optional Key Focus / Assets</label>
                  <input
                    type="text"
                    value={customFeatures}
                    onChange={(e) => setCustomFeatures(e.target.value)}
                    placeholder="e.g., Stripe Payment processing, JWT login gates"
                    className="w-full px-4 py-2.5 bg-zinc-900/50 border border-zinc-800 focus:border-zinc-700/80 rounded-xl text-xs outline-none text-zinc-100 placeholder-zinc-500 focus:ring-1 focus:ring-zinc-700"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading || !name.trim()}
                  className={`w-full py-3 rounded-xl font-bold text-xs text-white shadow-md flex items-center justify-center gap-2 transition-all duration-150 ${
                    loading || !name.trim() 
                      ? "bg-zinc-800 text-zinc-500 border border-zinc-700/30 cursor-not-allowed shadow-none" 
                      : "accent-gradient hover:opacity-90 active:scale-98 cursor-pointer shadow-blue-500/10"
                  }`}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Formulating Console...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Compile System Spec</span>
                    </>
                  )}
                </button>
              </form>

              {loading && (
                <div className="absolute inset-0 bg-zinc-950/95 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center animate-fadeIn z-10">
                  <Loader2 className="w-10 h-10 text-cyan-400 animate-spin mb-4" />
                  <p className="font-extrabold text-zinc-200 text-sm tracking-tight mb-1">Compiling Software Specs</p>
                  <p className="text-xs text-zinc-505 leading-normal max-w-[200px] font-mono">{statusMessage}</p>
                </div>
              )}
            </div>

            {/* Ready Preset Templates */}
            <div 
              id="blueprints-preset-card"
              className={`glass-panel rounded-3xl p-6 transition-all duration-700 ${
                highlightSidebarPreset ? "ring-2 ring-cyan-500/80 shadow-[0_0_25px_rgba(6,182,212,0.3)] scale-[1.01]" : ""
              }`}
            >
              <h3 className="font-extrabold text-zinc-505 text-[10px] tracking-widest uppercase mb-4 font-mono">Blueprint Libraries</h3>
              <div className="space-y-3">
                {SAMPLE_PROJECTS.map((sample) => (
                  <button
                    key={sample.id}
                    onClick={() => handleLoadPreset(sample.spec)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all duration-150 flex items-center justify-between ${
                      activeProject.projectName === sample.spec.projectName
                        ? "accent-gradient text-white border-transparent shadow-md"
                        : "bg-zinc-900/40 hover:bg-zinc-900/70 border-zinc-800/80 text-zinc-200 cursor-pointer"
                    }`}
                  >
                    <div>
                      <div className="font-bold text-xs">{sample.label}</div>
                      <p className={`text-[11px] mt-1 line-clamp-1 ${
                        activeProject.projectName === sample.spec.projectName ? "text-cyan-100" : "text-zinc-500"
                      }`}>
                        {sample.spec.projectDescription}
                       </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-zinc-400 font-extrabold shrink-0 pl-1" />
                  </button>
                ))}
              </div>
            </div>

            {/* Availability Widget and Developer status log */}
            <div className="glass-panel rounded-3xl p-6 relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2 text-blue-400">
                  <Info className="w-4 h-4 shrink-0" />
                  <span className="text-[10px] font-bold uppercase tracking-widest font-mono font-sans font-semibold">Developer Instructions</span>
                </div>
                <p className="text-[11px] text-zinc-400 leading-relaxed mb-4">
                  This environment runs dynamic server-side connections on JavaScript. You can check task steps, log endpoints, copy environment templates, or click <strong className="text-slate-200">AI Boilerplate</strong> in the roadmap view to write custom modular scripts instantly.
                </p>
                <div className="p-3 bg-zinc-900/50 rounded-xl border border-zinc-800">
                  <p className="text-[9px] text-zinc-505 uppercase mb-1 font-mono">Active Node Configuration</p>
                  <p className="text-[10px] font-mono text-zinc-300 leading-relaxed">
                    US-EAST-1 // EDGE_OPTIMIZED<br/>
                    LATENCY: 14ms // UPTIME: 99.998%
                  </p>
                </div>
              </div>
              <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-blue-500/10 blur-3xl" />
            </div>

            {/* Live Security & Validation Tester (Axios + BcryptJS + Express-Validator + XSS-Clean) */}
            <div className="glass-panel rounded-3xl p-6 relative overflow-hidden border border-zinc-800">
              <div className="flex items-center gap-2 mb-3">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 animate-pulse" />
                <div>
                  <h3 className="font-extrabold text-zinc-100 text-xs uppercase tracking-widest font-mono">Security Suite Playground</h3>
                  <p className="text-[10px] text-zinc-500 font-mono">Axios • Bcryptjs • Express-Validator • XSS Protection</p>
                </div>
              </div>

              <form onSubmit={handleTestSecurity} className="space-y-3 mt-4">
                <div>
                  <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-1 font-mono">Input Email (express-validator)</label>
                  <input
                    type="text"
                    value={secEmail}
                    onChange={(e) => setSecEmail(e.target.value)}
                    placeholder="user@domain.com"
                    className="w-full px-3 py-2 bg-zinc-900/60 border border-zinc-800 rounded-xl text-xs text-zinc-200 outline-none focus:border-emerald-500/60 font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-1 font-mono">Input Raw Password (bcryptjs hash)</label>
                  <input
                    type="password"
                    value={secPassword}
                    onChange={(e) => setSecPassword(e.target.value)}
                    placeholder="Password min 6 chars"
                    className="w-full px-3 py-2 bg-zinc-900/60 border border-zinc-800 rounded-xl text-xs text-zinc-200 outline-none focus:border-emerald-500/60 font-mono"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={secLoading}
                  className="w-full py-2.5 px-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
                >
                  {secLoading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
                      <span>Running Security Gate...</span>
                    </>
                  ) : (
                    <>
                      <KeyRound className="w-3.5 h-3.5 text-emerald-200" />
                      <span>Test Hash & Validation (Axios)</span>
                    </>
                  )}
                </button>
              </form>

              {secError && (
                <div className="mt-3 p-3 bg-red-950/40 border border-red-500/30 rounded-xl text-[11px] text-red-300 font-mono">
                  <strong>Validator Failed:</strong> {secError}
                </div>
              )}

              {secResult && (
                <div className="mt-3 p-3.5 bg-zinc-950 border border-emerald-500/30 rounded-xl space-y-2 text-xxs font-mono animate-fadeIn">
                  <div className="flex items-center justify-between text-emerald-400 font-bold border-b border-zinc-900 pb-1">
                    <span>Validation Passed</span>
                    <span className="text-[9px] bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">XSS Clean</span>
                  </div>
                  <div>
                    <span className="text-zinc-500">Sanitized Email: </span>
                    <span className="text-zinc-200 font-bold">{secResult.email}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500">Bcrypt Hash (10 rounds): </span>
                    <p className="text-emerald-300 break-all bg-zinc-900 p-2 rounded mt-1 border border-zinc-850 font-mono">
                      {secResult.hashedPassword}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* MongoDB Mongoose Playground */}
            <div className="glass-panel rounded-3xl p-6 relative overflow-hidden border border-zinc-800">
              <div className="flex items-center gap-2 mb-3">
                <Database className="w-5 h-5 text-emerald-400 shrink-0 animate-pulse" />
                <div>
                  <h3 className="font-extrabold text-zinc-100 text-xs uppercase tracking-widest font-mono">MongoDB + Mongoose Playground</h3>
                  <p className="text-[10px] text-zinc-500 font-mono">Schema Validation • ODM Document Builder</p>
                </div>
              </div>

              <form onSubmit={handleTestMongo} className="space-y-3 mt-4">
                <div>
                  <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-1 font-mono">Target Collection Name</label>
                  <input
                    type="text"
                    value={mongoCollection}
                    onChange={(e) => setMongoCollection(e.target.value)}
                    placeholder="e.g. Users"
                    className="w-full px-3 py-2 bg-zinc-900/60 border border-zinc-800 rounded-xl text-xs text-zinc-200 outline-none focus:border-emerald-500/60 font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-1 font-mono">Document Payload JSON</label>
                  <textarea
                    value={mongoSampleJson}
                    onChange={(e) => setMongoSampleJson(e.target.value)}
                    rows={4}
                    className="w-full px-3 py-2 bg-zinc-900/60 border border-zinc-800 rounded-xl text-xs text-emerald-300 outline-none focus:border-emerald-500/60 font-mono leading-relaxed"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={mongoLoading}
                  className="w-full py-2.5 px-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
                >
                  {mongoLoading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
                      <span>Validating Document...</span>
                    </>
                  ) : (
                    <>
                      <Database className="w-3.5 h-3.5 text-emerald-200" />
                      <span>Validate Mongoose Schema</span>
                    </>
                  )}
                </button>
              </form>

              {mongoError && (
                <div className="mt-3 p-3 bg-red-950/40 border border-red-500/30 rounded-xl text-[11px] text-red-300 font-mono">
                  <strong>Validation Error:</strong> {mongoError}
                </div>
              )}

              {mongoResult && (
                <div className="mt-3 p-3.5 bg-zinc-950 border border-emerald-500/30 rounded-xl space-y-2 text-xxs font-mono animate-fadeIn">
                  <div className="flex items-center justify-between text-emerald-400 font-bold border-b border-zinc-900 pb-1">
                    <span>{mongoResult.engine}</span>
                    <span className="text-[9px] bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20 uppercase">{mongoResult.connectionState}</span>
                  </div>
                  <p className="text-zinc-300 text-[10px]">{mongoResult.validationMessage}</p>
                  <div>
                    <span className="text-zinc-500">Inferred Fields: </span>
                    <span className="text-zinc-300 font-bold">{(mongoResult.schemaFields || []).join(", ")}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Redis ioredis Cache Playground */}
            <div className="glass-panel rounded-3xl p-6 relative overflow-hidden border border-zinc-800">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="w-5 h-5 text-red-400 shrink-0 animate-pulse" />
                <div>
                  <h3 className="font-extrabold text-zinc-100 text-xs uppercase tracking-widest font-mono">Redis Cache Engine</h3>
                  <p className="text-[10px] text-zinc-500 font-mono">ioredis • In-Memory Key-Value & TTL</p>
                </div>
              </div>

              <form onSubmit={handleTestRedis} className="space-y-3 mt-4">
                <div>
                  <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-1 font-mono">Redis Cache Key</label>
                  <input
                    type="text"
                    value={redisKey}
                    onChange={(e) => setRedisKey(e.target.value)}
                    placeholder="e.g. user:session:102"
                    className="w-full px-3 py-2 bg-zinc-900/60 border border-zinc-800 rounded-xl text-xs text-zinc-200 outline-none focus:border-red-500/60 font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-1 font-mono">Cache Payload Value</label>
                  <input
                    type="text"
                    value={redisValue}
                    onChange={(e) => setRedisValue(e.target.value)}
                    placeholder="Data or JSON string"
                    className="w-full px-3 py-2 bg-zinc-900/60 border border-zinc-800 rounded-xl text-xs text-red-300 outline-none focus:border-red-500/60 font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-widest mb-1 font-mono">TTL Expiry (Seconds)</label>
                  <input
                    type="number"
                    value={redisTtl}
                    onChange={(e) => setRedisTtl(e.target.value)}
                    className="w-full px-3 py-2 bg-zinc-900/60 border border-zinc-800 rounded-xl text-xs text-zinc-200 outline-none focus:border-red-500/60 font-mono"
                  />
                </div>

                <button
                  type="submit"
                  disabled={redisLoading}
                  className="w-full py-2.5 px-3 bg-red-600 hover:bg-red-500 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
                >
                  {redisLoading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
                      <span>Writing Cache Key...</span>
                    </>
                  ) : (
                    <>
                      <Zap className="w-3.5 h-3.5 text-red-200" />
                      <span>Test Redis ioredis SET/GET</span>
                    </>
                  )}
                </button>
              </form>

              {redisError && (
                <div className="mt-3 p-3 bg-red-950/40 border border-red-500/30 rounded-xl text-[11px] text-red-300 font-mono">
                  <strong>Redis Error:</strong> {redisError}
                </div>
              )}

              {redisResult && (
                <div className="mt-3 p-3.5 bg-zinc-950 border border-red-500/30 rounded-xl space-y-2 text-xxs font-mono animate-fadeIn">
                  <div className="flex items-center justify-between text-red-400 font-bold border-b border-zinc-900 pb-1">
                    <span>{redisResult.engine}</span>
                    <span className="text-[9px] bg-red-500/10 px-1.5 py-0.5 rounded border border-red-500/20 uppercase">{redisResult.status}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500">Key: </span>
                    <span className="text-zinc-200 font-bold">{redisResult.key}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500">Value: </span>
                    <span className="text-red-300">{redisResult.value}</span>
                  </div>
                  <div className="text-[9px] text-zinc-500">
                    TTL: {redisResult.ttlSeconds}s • Mode: {redisResult.isRealConnection ? "Live Redis Server" : "Sandboxed Cache Simulation"}
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* RIGHT SIDEBAR: Specification Workspace Dashboard */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Active Workspace Header Card */}
            <div className="glass-panel shadow-xl rounded-3xl p-6 relative overflow-hidden flex flex-col">
              <div className="absolute top-0 left-0 w-full h-1 shimmer" />
              
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-zinc-800/60">
                <div className="space-y-1.5 md:max-w-xl">
                  <div className="flex items-center gap-2">
                    <span className={`text-[9px] uppercase font-mono tracking-wider font-bold px-2 py-0.5 rounded border ${themeColors.badge}`}>
                      {activeProject.stackTheme}
                    </span>
                    <span className="text-[10px] text-zinc-655 font-mono tracking-wider">•</span>
                    <span className="text-[10px] text-zinc-400 font-mono font-medium">Target: {activeProject.databaseSchema.databaseType}</span>
                  </div>
                  <h1 className="font-sans font-black text-3xl tracking-tight text-white mb-1 leading-none" id="project-main-title">
                    {activeProject.projectName}
                  </h1>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {activeProject.projectDescription}
                  </p>
                </div>

                {/* Progress Pie Metric */}
                <div className="flex items-center gap-4 bg-zinc-950/60 p-4 rounded-xl border border-zinc-800/85 shrink-0 w-full md:w-auto">
                  <div className="w-16 h-16 shrink-0 font-sans text-xs flex items-center justify-center">
                    {mounted ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={chartData}
                            innerRadius={20}
                            outerRadius={30}
                            paddingAngle={2}
                            dataKey="value"
                          >
                            <Cell fill="#06b6d4" />
                            <Cell fill="#27272a" />
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="w-full h-full rounded-full border border-zinc-800 animate-pulse" />
                    )}
                  </div>
                  <div>
                    <div className="text-xl font-black text-white tracking-tight">{completionPercent}%</div>
                    <div className="text-[9px] font-extrabold uppercase text-zinc-400 tracking-widest font-mono">Completed</div>
                    <div className="text-xxs font-mono text-zinc-505">{completedCount} of {totalTasks} Tasks</div>
                  </div>
                </div>
              </div>

              {/* Summary Paragraph */}
              <div className="mt-4 p-4 bg-zinc-900/30 border border-zinc-855 rounded-xl flex items-start gap-4">
                <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div className="text-xs text-zinc-300 leading-relaxed">
                  <strong className="font-extrabold text-zinc-200 uppercase tracking-wider text-[10px] font-mono mr-1">Architect Summary:</strong> {activeProject.summary}
                </div>
              </div>

              {/* Navigation Workspace Tabs */}
              <div id="workspace-tabs-anchor" className="flex flex-wrap items-center gap-2 mt-6">
                <button
                  onClick={() => setActiveTab("roadmap")}
                  className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                    activeTab === "roadmap"
                      ? "accent-gradient text-white shadow-md shadow-blue-500/10"
                      : "bg-zinc-900/60 hover:bg-zinc-850 text-zinc-300 border border-zinc-800"
                  }`}
                >
                  <ListChecks className="w-4 h-4" />
                  <span>Development Roadmap</span>
                </button>

                <button
                  onClick={() => setActiveTab("database")}
                  className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                    activeTab === "database"
                      ? "accent-gradient text-white shadow-md shadow-blue-500/10"
                      : "bg-zinc-900/60 hover:bg-zinc-850 text-zinc-300 border border-zinc-800"
                  }`}
                >
                  <Database className="w-4 h-4" />
                  <span>Database Entity Class</span>
                </button>

                <button
                  onClick={() => setActiveTab("api")}
                  className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                    activeTab === "api"
                      ? "accent-gradient text-white shadow-md shadow-blue-500/10"
                      : "bg-zinc-900/60 hover:bg-zinc-850 text-zinc-300 border border-zinc-800"
                  }`}
                >
                  <Globe className="w-4 h-4" />
                  <span>Backend Endpoints</span>
                </button>

                <button
                  onClick={() => setActiveTab("env")}
                  className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                    activeTab === "env"
                      ? "accent-gradient text-white shadow-md shadow-blue-500/10"
                      : "bg-zinc-900/60 hover:bg-zinc-855 text-zinc-300 border border-zinc-800"
                  }`}
                >
                  <Variable className="w-4 h-4" />
                  <span>Environment Blueprint</span>
                </button>
              </div>

            </div>

            {/* TAB INTERACTIVE CONTENT */}
            <div className="mt-6">

              {/* 1. Roadmap Tab panel */}
              {activeTab === "roadmap" && (
                <div className="space-y-6 animate-slideUp">
                  {/* Step-by-Step AI Roadmap Wizard Banner */}
                  <div className="glass-panel rounded-3xl p-5 border border-cyan-500/30 bg-gradient-to-r from-cyan-950/40 via-zinc-900/80 to-blue-950/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl accent-gradient flex items-center justify-center text-white shadow-lg shrink-0">
                        <Wand2 className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-extrabold text-white text-sm">Step-by-Step AI Roadmap Wizard</h3>
                          <span className="text-[9px] bg-cyan-500/20 text-cyan-300 font-mono font-bold px-2 py-0.5 rounded-full border border-cyan-500/30 uppercase">Interactive</span>
                        </div>
                        <p className="text-xs text-zinc-400 mt-0.5">Input your project goal to generate custom task sequences & save them to local state.</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setIsWizardOpen(true)}
                      className="w-full sm:w-auto px-4 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-black font-extrabold text-xs rounded-xl shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2 shrink-0 active:scale-98"
                    >
                      <Sparkles className="w-4 h-4 fill-black" />
                      <span>Launch Roadmap Wizard</span>
                    </button>
                  </div>

                  {activeProject.roadmapStages.map((stage, sIdx) => (
                    <div 
                      key={stage.stageTitle + sIdx}
                      className="glass-panel rounded-3xl overflow-hidden shadow-lg"
                      id={`roadmap-stage-${sIdx}`}
                    >
                      {/* Stage banner */}
                      <div className="bg-zinc-900/40 border-b border-zinc-850 p-5 flex items-start sm:items-center justify-between flex-col sm:flex-row gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="w-5 h-5 rounded accent-gradient text-white font-mono text-[10px] font-extrabold flex items-center justify-center">
                              {sIdx + 1}
                            </span>
                            <h3 className="font-extrabold text-white text-sm tracking-tight">{stage.stageTitle}</h3>
                          </div>
                          <p className="text-xs text-zinc-400 mt-1 pl-7 leading-relaxed font-semibold">
                            {stage.stageDescription}
                          </p>
                        </div>
                        <span className="text-[10px] bg-zinc-800 text-zinc-300 px-2.5 py-1 rounded-full font-mono font-medium shrink-0">
                          {stage.tasks.filter(t => completedTasks[t.id]).length}/{stage.tasks.length} Done
                        </span>
                      </div>

                      {/* Tasks of current stage */}
                      <div className="divide-y divide-zinc-900 bg-zinc-950/10">
                        {stage.tasks.map((task) => (
                           <div 
                            key={task.id}
                            className={`p-5 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-5 hover:bg-zinc-900/20 ${
                              completedTasks[task.id] ? "bg-cyan-500/[0.02]" : ""
                            }`}
                            id={`task-item-${task.id}`}
                          >
                            <div className="flex items-start gap-4 flex-1">
                              {/* Task item checkbox */}
                              <button
                                onClick={() => handleToggleTask(task.id)}
                                className="mt-1 flex-shrink-0 cursor-pointer text-zinc-500 hover:text-cyan-400 focus:outline-none bg-transparent border-none p-0"
                                aria-label={`Toggle task: ${task.title}`}
                              >
                                {completedTasks[task.id] ? (
                                  <CheckCircle className="w-5 h-5 text-cyan-400 fill-cyan-950/20" />
                                ) : (
                                  <Circle className="w-5 h-5 text-zinc-705" />
                                )}
                              </button>

                              <div className="space-y-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className={`text-[13px] font-semibold leading-none ${
                                    completedTasks[task.id] ? "text-zinc-505 line-through font-normal" : "text-zinc-100"
                                  }`}>
                                    {task.title}
                                  </span>
                                  
                                  {/* Difficulty pill indicator */}
                                  <span className={`text-[9.5px] font-mono px-1.5 py-0.2 rounded border uppercase tracking-wider ${
                                    task.difficulty.toLowerCase() === "easy"
                                      ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/20"
                                      : task.difficulty.toLowerCase() === "medium"
                                      ? "bg-amber-500/15 text-amber-400 border-amber-500/20"
                                      : "bg-red-500/15 text-red-500 border-red-500/20"
                                  }`}>
                                    {task.difficulty}
                                  </span>
                                </div>

                                <p className="text-xs text-zinc-400 leading-relaxed max-w-xl">
                                  {task.description}
                                </p>

                                {/* Involved components files */}
                                {task.filesInvolved && task.filesInvolved.length > 0 && (
                                  <div className="flex flex-wrap items-center gap-1.5 pt-1.5">
                                    <span className="text-[9px] uppercase tracking-wider text-zinc-555 font-bold font-mono">Files:</span>
                                    {task.filesInvolved.map((file) => (
                                      <span key={file} className="text-[10px] font-mono bg-zinc-900 text-zinc-300 border border-zinc-800 px-1.5 py-0.5 rounded">
                                        {file}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Actions Right Side */}
                            <div className="flex items-center gap-2 shrink-0 w-full md:w-auto justify-end">
                              <button
                                onClick={() => handleGenerateBoilerplateForTask(task)}
                                disabled={!!draftingBoilerplate}
                                className={`w-full md:w-auto py-2 px-3.5 rounded-lg text-xs font-mono border transition-all flex items-center justify-center gap-2 cursor-pointer ${
                                  draftingBoilerplate === task.id
                                    ? "bg-zinc-900 text-zinc-650 border-zinc-850 cursor-not-allowed"
                                    : "bg-zinc-900/60 hover:bg-zinc-855 text-zinc-200 border-zinc-800 hover:border-zinc-750 text-xs font-semibold"
                                }`}
                              >
                                {draftingBoilerplate === task.id ? (
                                  <>
                                    <Loader2 className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                                    <span>Writing...</span>
                                  </>
                                ) : (
                                  <>
                                    <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                                    <span>AI Boilerplate</span>
                                  </>
                                )}
                              </button>
                            </div>

                          </div>
                        ))}
                      </div>

                    </div>
                  ))}
                </div>
              )}

              {/* 2. Database Tab panel */}
              {activeTab === "database" && (
                <div className="glass-panel border border-zinc-800 rounded-3xl p-6 shadow-xl animate-slideUp">
                  <DbVisualizer schema={activeProject.databaseSchema} />
                </div>
              )}

              {/* 3. API Tab panel */}
              {activeTab === "api" && (
                <div className="glass-panel border border-zinc-800 rounded-3xl p-6 shadow-xl animate-slideUp">
                  <ApiTable 
                    endpoints={activeProject.apiEndpoints} 
                    onGenerateBoilerplate={async (api) => {
                      const endpointSlug = api.path.split("/").filter(Boolean).slice(1).join("-") || "endpoints";
                      const virtualTask = {
                        id: `api-${api.method.toLowerCase()}-${api.path.replace(/[^a-zA-Z0-9]/g, "-")}`,
                        title: `${api.method} ${api.path}`,
                        description: `API ROUTE HANDLER SPECIFICATION:\n\nCreate a secure, fully production-ready backend routing entry point and request handler function in the system representing ${api.method} request to ${api.path}.\n\nFunctional Goal:\n${api.description}\n\nExpected Request JSON Payload Details:\n${api.requestBody}\n\nExpected Response JSON Payload Details:\n${api.responsePayload}`,
                        difficulty: "Medium",
                        filesInvolved: [
                          `routes/api.js`,
                          `controllers/${endpointSlug}.controller.js`
                        ]
                      };
                      await handleGenerateBoilerplateForTask(virtualTask);
                    }}
                  />
                </div>
              )}

              {/* 4. Env Variables Tab panel */}
              {activeTab === "env" && (
                <div className="space-y-6 animate-slideUp">
                  {/* Environmental explanation info */}
                  <div className="glass-panel rounded-3xl p-6 shadow-xl">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 shrink-0">
                        <Variable className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-semibold text-white text-sm">Target Isolation Variables (.env)</h3>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          We recommend copying the blueprint template below into your localized root <code className="bg-zinc-905 px-1 py-0.5 rounded font-mono text-zinc-200 font-sans">.env</code> configurations. Make sure to hide sensitive keys from any clientside rendering engines!
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-zinc-950/45 border border-zinc-800/80 rounded-2xl overflow-hidden shadow-lg">
                    <div className="bg-zinc-900/40 border-b border-zinc-850 px-5 py-3.5 flex items-center justify-between">
                      <span className="font-mono text-xxs font-bold text-zinc-400 uppercase tracking-widest">.env.example Configuration Template</span>
                      <button
                        onClick={copyEnvToClipboard}
                        className="bg-zinc-800 hover:bg-zinc-700 text-zinc-100 px-3.5 py-1.5 rounded-lg text-xxs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        {envCopied ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" />
                            <span>Copied Template</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3 text-zinc-300" />
                            <span>Copy Template</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="p-6 text-cyan-400 font-mono text-xs overflow-x-auto selection:bg-cyan-950/40 leading-relaxed max-h-[300px]">
                      {envTextContent}
                    </pre>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeProject.environmentVariables.map((env, eIdx) => (
                      <div key={env.key + eIdx} className="bg-zinc-900/30 border border-zinc-800 p-4 rounded-xl shadow-md">
                        <div className="flex items-center justify-between mb-1.5">
                          <code className="font-mono text-xs font-bold text-white bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
                            {env.key}
                          </code>
                          {env.isSecret ? (
                            <span className="text-[9px] uppercase tracking-wider bg-red-500/15 text-red-400 border border-red-500/20 px-2 py-0.5 rounded-full font-bold font-mono">
                              Secret
                            </span>
                          ) : (
                            <span className="text-[9px] uppercase tracking-wider bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-full font-bold font-mono">
                              Public
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-zinc-400 mb-2.5 leading-normal">
                          {env.description}
                        </p>
                        <div className="text-[11px] font-mono text-zinc-400 bg-zinc-955/50 px-2.5 py-1.5 rounded-md border border-zinc-850 truncate">
                          Default: <span className="text-[11px] text-zinc-100 font-bold font-mono">{env.defaultValue}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>
              )}

            </div>

          </div>

        </div>

      </main>

      {/* FOOTER */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-zinc-900/60 text-[10px] font-mono text-zinc-500 uppercase tracking-widest flex flex-col md:flex-row items-center justify-between gap-4">
        <div>&copy; 2026 Yassine-Klt EXPERT_ENGINEER  Designed with ❤️ - ALL_RIGHTS_RESERVED</div>
        <div className="flex gap-6 text-[9px]">
          <span>React 19.x</span>
          <span>Vite 6.x</span>
          <span>Node 22.x</span>
          <span>Express 4.x</span>
        </div>
      </footer>

      {/* RENDER INJECTED BOILERPLATE TERMINAL POPUP */}
      {activeTaskBoilerplate && (
        <BoilerplateConsole
          markdown={activeTaskBoilerplate.markdown}
          taskTitle={activeTaskBoilerplate.taskTitle}
          filesInvolved={activeTaskBoilerplate.filesInvolved}
          onClose={() => setActiveTaskBoilerplate(null)}
        />
      )}

      {/* RENDER SYSTEM PROTOCOP NODAL MONITORING OVERLAY */}
      {isMonitorOpen && (
        <MonitoringConsole
          onClose={() => setIsMonitorOpen(false)}
          activeProjectName={activeProject.projectName}
        />
      )}

      {/* RENDER AI ROADMAP WIZARD STEP-BY-STEP MODAL */}
      <RoadmapWizardModal
        isOpen={isWizardOpen}
        onClose={() => setIsWizardOpen(false)}
        onApplyRoadmap={handleApplyRoadmapFromWizard}
      />
    </div>
  );
}

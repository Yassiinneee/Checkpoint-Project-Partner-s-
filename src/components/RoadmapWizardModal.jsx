import React, { useState } from "react";
import axios from "axios";
import {
  Sparkles,
  Wand2,
  CheckCircle2,
  Circle,
  Clock,
  ArrowRight,
  ArrowLeft,
  Plus,
  Trash2,
  Layers,
  ShieldAlert,
  Save,
  Loader2,
  X,
  Target,
  Sliders,
  Check,
  FileCode2
} from "lucide-react";

const PRESET_GOALS = [
  {
    title: "AI Support Chatbot",
    goal: "Build an intelligent customer support chatbot using Gemini API, WebSocket live streaming, Express middleware validation, and MongoDB chat log persistence.",
    stack: "MERN (MongoDB, Express, React, Node)",
    complexity: "MVP"
  },
  {
    title: "E-Commerce with Stripe",
    goal: "Develop a secure full-stack e-commerce marketplace featuring JWT authentication, product inventory management, Stripe payment processing, and order history tracking.",
    stack: "PERN (PostgreSQL, Express, React, Node)",
    complexity: "Production"
  },
  {
    title: "Realtime Analytics SaaS",
    goal: "Construct a high-performance metrics dashboard powered by Redis cache, rate-limited REST endpoints, and automated report generation.",
    stack: "SaaS Setup (Next.js, Tailwind, Postgres, Prisma)",
    complexity: "Production"
  }
];

const AVAILABLE_PRIORITIES = [
  "Authentication & JWT Security",
  "Mongoose / Database Schema Validation",
  "Redis Caching & Speed",
  "Express-Validator Input Sanitization",
  "Axios REST Integration",
  "Error Handling & XSS Clean"
];

export default function RoadmapWizardModal({ isOpen, onClose, onApplyRoadmap }) {
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState("");
  const [projectName, setProjectName] = useState("");
  const [stack, setStack] = useState("MERN (MongoDB, Express, React, Node)");
  const [complexity, setComplexity] = useState("MVP");
  const [selectedPriorities, setSelectedPriorities] = useState([
    "Authentication & JWT Security",
    "Express-Validator Input Sanitization"
  ]);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [statusMessage, setStatusMessage] = useState("");

  // Generated Roadmap Result
  const [roadmapData, setRoadmapData] = useState(null);
  const [localTaskCompletions, setLocalTaskCompletions] = useState({});
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskStageIndex, setNewTaskStageIndex] = useState(0);

  if (!isOpen) return null;

  const togglePriority = (p) => {
    if (selectedPriorities.includes(p)) {
      setSelectedPriorities(selectedPriorities.filter(item => item !== p));
    } else {
      setSelectedPriorities([...selectedPriorities, p]);
    }
  };

  const applyPresetGoal = (preset) => {
    setProjectName(preset.title);
    setGoal(preset.goal);
    setStack(preset.stack);
    setComplexity(preset.complexity);
  };

  const handleGenerateSequence = async () => {
    if (!goal.trim()) return;

    setStep(3);
    setLoading(true);
    setErrorMsg(null);
    setStatusMessage("Analyzing target project requirements...");

    const stepsProgress = [
      "Deconstructing goal into functional engineering milestones...",
      "Mapping dependency order for database & API routes...",
      "Formulating security protocols & validation checkpoints...",
      "Finalizing estimated effort & step-by-step development sequence..."
    ];

    let current = 0;
    const interval = setInterval(() => {
      if (current < stepsProgress.length - 1) {
        current++;
        setStatusMessage(stepsProgress[current]);
      }
    }, 1200);

    try {
      const res = await axios.post("/api/roadmap/wizard-generate", {
        goal,
        projectName: projectName || "AI Goal Project",
        stack,
        complexity,
        priorities: selectedPriorities
      });

      clearInterval(interval);
      setRoadmapData(res.data);
      setStep(4);
    } catch (err) {
      clearInterval(interval);
      console.error(err);
      const msg = err.response?.data?.error || err.message || "Failed to generate roadmap sequence.";
      setErrorMsg(msg);
      setStep(2);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleTaskCompletion = (taskId) => {
    setLocalTaskCompletions(prev => ({
      ...prev,
      [taskId]: !prev[taskId]
    }));
  };

  const handleAddTaskToStage = (stageIdx) => {
    if (!newTaskTitle.trim() || !roadmapData) return;

    const newTaskObj = {
      id: `custom_${Date.now().toString(36)}`,
      title: newTaskTitle.trim(),
      description: "User-defined development task added via Wizard.",
      difficulty: "Medium",
      estimatedTime: "1 hour",
      filesInvolved: ["src/custom-task.js"]
    };

    const updatedStages = [...roadmapData.roadmapStages];
    updatedStages[stageIdx].tasks.push(newTaskObj);

    setRoadmapData({
      ...roadmapData,
      roadmapStages: updatedStages
    });

    setNewTaskTitle("");
  };

  const handleDeleteTask = (stageIdx, taskIdx) => {
    if (!roadmapData) return;
    const updatedStages = [...roadmapData.roadmapStages];
    updatedStages[stageIdx].tasks.splice(taskIdx, 1);
    setRoadmapData({
      ...roadmapData,
      roadmapStages: updatedStages
    });
  };

  const handleSaveToLocalState = () => {
    if (!roadmapData) return;

    // Convert roadmap wizard format into active project spec format
    const fullBlueprintSpec = {
      projectName: roadmapData.projectName || projectName || "Goal Roadmap Project",
      projectDescription: roadmapData.projectDescription || goal,
      stackTheme: "Modern Emerald",
      summary: roadmapData.summary || "Custom step-by-step development sequence generated by AI Roadmap Wizard.",
      databaseSchema: {
        databaseType: stack.includes("Postgres") ? "PostgreSQL" : "MongoDB",
        entities: [
          {
            name: "ProjectTasks",
            description: "Persisted development tasks generated via Wizard",
            fields: [
              { name: "taskId", type: "String", required: true, description: "Unique task identifier" },
              { name: "title", type: "String", required: true, description: "Task headline" },
              { name: "completed", type: "Boolean", required: true, description: "Local completion status" }
            ],
            relations: ["User"]
          }
        ]
      },
      apiEndpoints: [
        {
          method: "POST",
          path: "/api/roadmap/tasks",
          description: "Persists task sequence updates to local state",
          requestBody: "{ taskId: string, completed: boolean }",
          responsePayload: "{ success: true, timestamp: string }"
        }
      ],
      roadmapStages: roadmapData.roadmapStages,
      environmentVariables: [
        { key: "PROJECT_GOAL", defaultValue: goal.slice(0, 30), description: "Target vision identifier", isSecret: false },
        { key: "COMPLEXITY_LEVEL", defaultValue: complexity, description: "Target scope tier", isSecret: false }
      ]
    };

    // Save to localStorage for durable client-side persistence
    try {
      localStorage.setItem("devarch_saved_wizard_roadmap", JSON.stringify({
        spec: fullBlueprintSpec,
        completions: localTaskCompletions,
        savedAt: new Date().toISOString()
      }));
    } catch (e) {
      console.warn("localStorage write failed:", e);
    }

    // Pass to parent handler to update workspace state
    if (onApplyRoadmap) {
      onApplyRoadmap(fullBlueprintSpec, localTaskCompletions);
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fadeIn">
      <div className="glass-panel w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl border border-zinc-700/80 bg-zinc-950/95 my-auto max-h-[90vh] flex flex-col">
        
        {/* Wizard Header */}
        <div className="p-6 bg-zinc-900/60 border-b border-zinc-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl accent-gradient flex items-center justify-center text-white shadow-lg shrink-0">
              <Wand2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-extrabold text-white text-base tracking-tight">Step-by-Step Roadmap Wizard</h2>
                <span className="text-[9px] bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded-full font-mono uppercase font-semibold">
                  Local State Sync
                </span>
              </div>
              <p className="text-xs text-zinc-400">Transform any development goal into an actionable sequence of tasks</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-zinc-850 hover:bg-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Step Navigation Indicator */}
        <div className="px-6 py-3 bg-zinc-900/30 border-b border-zinc-850/80 flex items-center justify-between text-xs font-mono shrink-0 overflow-x-auto">
          <div className="flex items-center gap-6 min-w-max">
            <div className={`flex items-center gap-2 ${step === 1 ? "text-cyan-400 font-bold" : step > 1 ? "text-emerald-400" : "text-zinc-500"}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 1 ? "bg-cyan-500 text-black font-bold" : step > 1 ? "bg-emerald-500 text-black font-bold" : "bg-zinc-800 text-zinc-400"}`}>
                {step > 1 ? <Check className="w-3 h-3" /> : "1"}
              </span>
              <span>1. Project Goal</span>
            </div>

            <span className="text-zinc-700">→</span>

            <div className={`flex items-center gap-2 ${step === 2 ? "text-cyan-400 font-bold" : step > 2 ? "text-emerald-400" : "text-zinc-500"}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 2 ? "bg-cyan-500 text-black font-bold" : step > 2 ? "bg-emerald-500 text-black font-bold" : "bg-zinc-800 text-zinc-400"}`}>
                {step > 2 ? <Check className="w-3 h-3" /> : "2"}
              </span>
              <span>2. Technical Parameters</span>
            </div>

            <span className="text-zinc-700">→</span>

            <div className={`flex items-center gap-2 ${step === 3 ? "text-cyan-400 font-bold animate-pulse" : step > 3 ? "text-emerald-400" : "text-zinc-500"}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 3 ? "bg-cyan-500 text-black font-bold" : step > 3 ? "bg-emerald-500 text-black font-bold" : "bg-zinc-800 text-zinc-400"}`}>
                {step > 3 ? <Check className="w-3 h-3" /> : "3"}
              </span>
              <span>3. AI Generation</span>
            </div>

            <span className="text-zinc-700">→</span>

            <div className={`flex items-center gap-2 ${step === 4 ? "text-cyan-400 font-bold" : "text-zinc-500"}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 4 ? "bg-cyan-500 text-black font-bold" : "bg-zinc-800 text-zinc-400"}`}>
                4
              </span>
              <span>4. Review & Save Local State</span>
            </div>
          </div>
        </div>

        {/* Wizard Body Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {errorMsg && (
            <div className="p-4 bg-red-950/50 border border-red-500/40 rounded-2xl flex items-center gap-3 text-xs text-red-200">
              <ShieldAlert className="w-5 h-5 text-red-400 shrink-0" />
              <div><strong>Wizard Error:</strong> {errorMsg}</div>
            </div>
          )}

          {/* STEP 1: Goal & Vision Input */}
          {step === 1 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Target className="w-4 h-4 text-cyan-400" />
                  What is your project goal or functional vision?
                </h3>
                <p className="text-xs text-zinc-400">Describe what you want to build in plain English. The AI will parse your goal into an actionable roadmap sequence.</p>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1.5 font-mono">Project Name (Optional)</label>
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="e.g. Smart Order Dispatcher"
                  className="w-full px-4 py-2.5 bg-zinc-900/70 border border-zinc-800 focus:border-cyan-500/60 rounded-xl text-xs outline-none text-zinc-100 font-medium"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1.5 font-mono">Detailed Development Goal</label>
                <textarea
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  rows={4}
                  placeholder="e.g. Create a full-stack real-time collaboration tool with JWT user auth, MongoDB document trees, Redis cache for online presence, and Express-Validator sanitization..."
                  className="w-full px-4 py-3 bg-zinc-900/70 border border-zinc-800 focus:border-cyan-500/60 rounded-xl text-xs text-zinc-100 outline-none leading-relaxed font-sans placeholder-zinc-500"
                />
              </div>

              {/* Quick Presets */}
              <div>
                <span className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2 font-mono">Or pick a starter goal template:</span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {PRESET_GOALS.map((preset, idx) => (
                    <button
                      key={idx}
                      onClick={() => applyPresetGoal(preset)}
                      className="p-3 bg-zinc-900/40 hover:bg-zinc-850 border border-zinc-800 hover:border-cyan-500/40 rounded-xl text-left transition-all cursor-pointer group"
                    >
                      <div className="font-bold text-xs text-zinc-200 group-hover:text-cyan-400 transition-colors">{preset.title}</div>
                      <p className="text-[10px] text-zinc-500 line-clamp-2 mt-1">{preset.goal}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Technical Parameters */}
          {step === 2 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-cyan-400" />
                  Define Technical Scope & Architecture Preferences
                </h3>
                <p className="text-xs text-zinc-400">Tailor the target tech stack and engineering priorities for your task sequence.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1.5 font-mono">Target Tech Stack</label>
                  <select
                    value={stack}
                    onChange={(e) => setStack(e.target.value)}
                    className="w-full px-3 py-2.5 bg-zinc-900/70 border border-zinc-800 focus:border-cyan-500/60 rounded-xl text-xs text-zinc-200 font-semibold outline-none"
                  >
                    <option>MERN (MongoDB, Express, React, Node)</option>
                    <option>PERN (PostgreSQL, Express, React, Node)</option>
                    <option>SaaS Setup (Next.js, Tailwind, Postgres, Prisma)</option>
                    <option>Serverless Applet (React, Firebase, Firestore)</option>
                    <option>Mobile App Backend (React Native, Express, SQLite)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1.5 font-mono">Target Complexity Scope</label>
                  <select
                    value={complexity}
                    onChange={(e) => setComplexity(e.target.value)}
                    className="w-full px-3 py-2.5 bg-zinc-900/70 border border-zinc-800 focus:border-cyan-500/60 rounded-xl text-xs text-zinc-200 font-semibold outline-none"
                  >
                    <option value="Prototype">Rapid Prototype (1-3 Days)</option>
                    <option value="MVP">Feature MVP (1-2 Weeks)</option>
                    <option value="Production">Production Grade (3-4 Weeks)</option>
                    <option value="Enterprise">Enterprise Architecture (Multi-module)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2 font-mono">Core Engineering Focus (Select multiple)</label>
                <div className="flex flex-wrap gap-2">
                  {AVAILABLE_PRIORITIES.map((p) => {
                    const isSelected = selectedPriorities.includes(p);
                    return (
                      <button
                        key={p}
                        onClick={() => togglePriority(p)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-mono font-medium border transition-all cursor-pointer flex items-center gap-1.5 ${
                          isSelected
                            ? "bg-cyan-500/10 border-cyan-500/50 text-cyan-300"
                            : "bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:border-zinc-700"
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5 text-cyan-400" />}
                        <span>{p}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: AI Generation Loading State */}
          {step === 3 && (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-4 animate-fadeIn">
              <div className="relative">
                <div className="w-16 h-16 rounded-3xl accent-gradient flex items-center justify-center text-white shadow-xl shadow-cyan-500/20 animate-pulse">
                  <Sparkles className="w-8 h-8" />
                </div>
                <Loader2 className="w-20 h-20 text-cyan-400 animate-spin absolute -top-2 -left-2" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-white">Synthesizing Sequential Task Roadmap</h3>
                <p className="text-xs font-mono text-cyan-400 mt-1 max-w-sm mx-auto">{statusMessage}</p>
              </div>
              <p className="text-[11px] text-zinc-500 max-w-md">Our Gemini AI server engine is analyzing your goal and organizing development stages, task difficulties, and implementation steps.</p>
            </div>
          )}

          {/* STEP 4: Interactive Review & Local State Storage */}
          {step === 4 && roadmapData && (
            <div className="space-y-6 animate-fadeIn">
              
              {/* Summary overview header */}
              <div className="p-4 bg-zinc-900/60 border border-zinc-800 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-extrabold text-white text-base">{roadmapData.projectName || "Generated Roadmap"}</h3>
                  <p className="text-xs text-zinc-400 mt-0.5">{roadmapData.summary}</p>
                </div>
                <div className="flex items-center gap-2 bg-zinc-950 px-3 py-1.5 rounded-xl border border-zinc-800 text-xs font-mono text-cyan-400 shrink-0">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Est. Total: {roadmapData.estimatedTotalTime || "3-5 days"}</span>
                </div>
              </div>

              {/* Sequential Task Stages */}
              <div className="space-y-5">
                {roadmapData.roadmapStages.map((stage, stageIdx) => (
                  <div key={stageIdx} className="bg-zinc-900/40 border border-zinc-800 rounded-2xl overflow-hidden">
                    <div className="bg-zinc-900/80 px-4 py-3 border-b border-zinc-850 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-lg accent-gradient text-white text-xs font-mono font-extrabold flex items-center justify-center">
                          {stageIdx + 1}
                        </span>
                        <h4 className="font-bold text-xs text-white tracking-wide">{stage.stageTitle}</h4>
                      </div>
                      <span className="text-[10px] font-mono text-zinc-400">
                        {stage.tasks.length} Development Tasks
                      </span>
                    </div>

                    <div className="divide-y divide-zinc-900">
                      {stage.tasks.map((task, taskIdx) => {
                        const isDone = localTaskCompletions[task.id];
                        return (
                          <div key={task.id || taskIdx} className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:bg-zinc-900/30 transition-colors">
                            <div className="flex items-start gap-3">
                              <button
                                onClick={() => handleToggleTaskCompletion(task.id)}
                                className="mt-0.5 text-zinc-500 hover:text-cyan-400 transition-colors cursor-pointer bg-transparent border-none p-0"
                              >
                                {isDone ? (
                                  <CheckCircle2 className="w-4 h-4 text-cyan-400 fill-cyan-950" />
                                ) : (
                                  <Circle className="w-4 h-4 text-zinc-600" />
                                )}
                              </button>

                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className={`text-xs font-bold ${isDone ? "line-through text-zinc-500" : "text-zinc-200"}`}>
                                    {task.title}
                                  </span>
                                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-zinc-750">
                                    {task.difficulty || "Medium"}
                                  </span>
                                  <span className="text-[9px] font-mono text-zinc-500">
                                    ⏱️ {task.estimatedTime || "1h"}
                                  </span>
                                </div>
                                <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">{task.description}</p>
                                
                                {task.filesInvolved && task.filesInvolved.length > 0 && (
                                  <div className="flex flex-wrap items-center gap-1.5 mt-2">
                                    <FileCode2 className="w-3 h-3 text-zinc-500" />
                                    {task.filesInvolved.map((file, fIdx) => (
                                      <span key={fIdx} className="text-[9px] font-mono text-zinc-400 bg-zinc-950 px-1.5 py-0.5 rounded border border-zinc-800">
                                        {file}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>

                            <button
                              onClick={() => handleDeleteTask(stageIdx, taskIdx)}
                              className="text-zinc-600 hover:text-red-400 transition-colors p-1 cursor-pointer bg-transparent border-none shrink-0 self-end sm:self-center"
                              title="Remove Task"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        );
                      })}
                    </div>

                    {/* Add Custom Task Inline Control */}
                    <div className="p-3 bg-zinc-950/60 border-t border-zinc-900 flex items-center gap-2">
                      <input
                        type="text"
                        placeholder="Add a custom task to this stage..."
                        value={newTaskStageIndex === stageIdx ? newTaskTitle : ""}
                        onChange={(e) => {
                          setNewTaskStageIndex(stageIdx);
                          setNewTaskTitle(e.target.value);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleAddTaskToStage(stageIdx);
                          }
                        }}
                        className="flex-1 px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-zinc-200 outline-none focus:border-cyan-500/50 font-sans"
                      />
                      <button
                        onClick={() => handleAddTaskToStage(stageIdx)}
                        disabled={newTaskStageIndex !== stageIdx || !newTaskTitle.trim()}
                        className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 text-xs font-bold text-white rounded-xl flex items-center gap-1 transition-all cursor-pointer shrink-0"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Task</span>
                      </button>
                    </div>

                  </div>
                ))}
              </div>

            </div>
          )}

        </div>

        {/* Wizard Footer Actions */}
        <div className="p-6 bg-zinc-900/60 border-t border-zinc-800 flex items-center justify-between shrink-0">
          <div>
            {step > 1 && step !== 3 && (
              <button
                onClick={() => setStep(step - 1)}
                className="px-4 py-2 bg-zinc-850 hover:bg-zinc-800 text-zinc-300 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            {step === 1 && (
              <button
                onClick={() => setStep(2)}
                disabled={!goal.trim()}
                className="px-5 py-2.5 accent-gradient hover:opacity-90 disabled:opacity-40 text-white text-xs font-bold rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-md shadow-blue-500/10"
              >
                <span>Next: Tech Scope</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            {step === 2 && (
              <button
                onClick={handleGenerateSequence}
                disabled={loading || !goal.trim()}
                className="px-6 py-2.5 accent-gradient hover:opacity-90 disabled:opacity-40 text-white text-xs font-bold rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-md shadow-cyan-500/10"
              >
                <Sparkles className="w-4 h-4" />
                <span>Generate Task Sequence</span>
              </button>
            )}

            {step === 4 && (
              <button
                onClick={handleSaveToLocalState}
                className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-lg shadow-emerald-500/20"
              >
                <Save className="w-4 h-4" />
                <span>Save Roadmap to Local State & Workspace</span>
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

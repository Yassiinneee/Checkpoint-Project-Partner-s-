import React, { useState, useEffect, useRef } from "react";
import { X, Play, RefreshCw, Layers, ShieldCheck, Cpu, Activity } from "lucide-react";
import { motion } from "motion/react";

const INITIAL_LOGS = [
  { timestamp: "20:30:12", type: "SYSTEM", message: "Initialize sandbox developer.console v1.4.2" },
  { timestamp: "20:30:13", type: "INFO", message: "Verifying local dependency manifests (package.json)..." },
  { timestamp: "20:30:14", type: "SUCCESS", message: "Environment verified. Vite daemon initialized on Port 3000" },
  { timestamp: "20:30:18", type: "INFO", message: "Active workspace route bound to production sandbox nodes..." },
  { timestamp: "20:35:42", type: "INFO", message: "UX_ENGINEER_01 environment established session index 6" },
  { timestamp: "20:35:45", type: "SUCCESS", message: "Secure Gemini-3.5 cognitive pipelines established with Edge Cache" },
];

const SHUFFLE_LOG_MESSAGES = [
  "Ping routing node US-EAST-1 response code 200 (OK)",
  "Telemetry probe reports CPU load optimized: 12% - 45% band",
  "Optimizing PostgreSQL database layout cache index...",
  "Synchronized workspace architecture model schema successfully",
  "AI Boilerplate compiler module hot-loaded & waiting client command",
  "Recalculating network routing paths: Selected standard Edge tunnel",
  "Scraping API documentation endpoints for metadata caching...",
  "Active workspace memory usage nominal: 142.1 MB / 1024 MB",
];

export function MonitoringConsole({ onClose, activeProjectName }) {
  const [logs, setLogs] = useState(INITIAL_LOGS);
  const [cpuUsage, setCpuUsage] = useState(38);
  const [latency, setLatency] = useState(14);
  const [memoryUsage, setMemoryUsage] = useState(132.4);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const logsEndRef = useRef(null);

  // Auto-scroll logs to bottom
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  // Simulate active background activity (slowly feed logs + fluctuate numbers)
  useEffect(() => {
    const timer = setInterval(() => {
      // Fluctuate CPU
      setCpuUsage(prev => {
        const offset = Math.floor(Math.random() * 11) - 5; // -5 to +5
        const next = prev + offset;
        return Math.max(10, Math.min(85, next));
      });

      // Fluctuate Latency
      setLatency(prev => {
        const offset = Math.floor(Math.random() * 5) - 2; // -2 to +2
        const next = prev + offset;
        return Math.max(9, Math.min(29, next));
      });

      // Randomly append a news log message some times
      if (Math.random() > 0.65) {
        const date = new Date();
        const timeStr = date.toTimeString().split(" ")[0];
        const randomMsg = SHUFFLE_LOG_MESSAGES[Math.floor(Math.random() * SHUFFLE_LOG_MESSAGES.length)];
        const types = ["INFO", "SUCCESS", "INFO"];
        const selectedType = types[Math.floor(Math.random() * types.length)];
        
        setLogs(prev => [
          ...prev,
          { timestamp: timeStr, type: selectedType, message: randomMsg }
        ]);
      }
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  // Action: ping diagnostic request
  const handleTriggerPing = () => {
    const date = new Date();
    const timeStr = date.toTimeString().split(" ")[0];
    
    // Set latency peak during ping
    setLatency(Math.floor(Math.random() * 15) + 32);
    setTimeout(() => setLatency(Math.floor(Math.random() * 6) + 12), 1000);

    setLogs(prev => [
      ...prev,
      { timestamp: timeStr, type: "SYSTEM", message: "Incoming dynamic ping triggered by client workspace" },
      { timestamp: timeStr, type: "SUCCESS", message: `Response resolved successfully. Target project: "${activeProjectName}" // Latency: 32ms` }
    ]);
  };

  // Action: run deep re-index optimize compile
  const handleReindex = () => {
    setIsRefreshing(true);
    const date = new Date();
    const timeStr = date.toTimeString().split(" ")[0];
    
    setLogs(prev => [
      ...prev,
      { timestamp: timeStr, type: "WARN", message: "CRITICAL: Initializing workspace architecture re-indexing algorithm..." }
    ]);

    setTimeout(() => {
      const finishDate = new Date();
      const finishTimeStr = finishDate.toTimeString().split(" ")[0];
      setLogs(prev => [
        ...prev,
        { timestamp: finishTimeStr, type: "SUCCESS", message: "SUCCESS: Normalized relational links re-cached. 100% indices optimization score" }
      ]);
      setMemoryUsage(prev => Math.max(110, prev - 12)); // Memory release simulation
      setIsRefreshing(false);
    }, 1500);
  };

  const handleClear = () => {
    const date = new Date();
    const timeStr = date.toTimeString().split(" ")[0];
    setLogs([
      { timestamp: timeStr, type: "SYSTEM", message: "Diagnostics logs stream cleared by operator" }
    ]);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fadeIn">
      <motion.div 
        initial={{ scale: 0.95, y: 15, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, y: 15, opacity: 0 }}
        transition={{ type: "spring", duration: 0.4 }}
        className="glass-panel w-full max-w-4xl rounded-3xl bg-zinc-950/95 border border-zinc-800 shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col max-h-[85vh]"
        id="monitoring-portal-overlay"
      >
        {/* Modal Header */}
        <div className="bg-zinc-900/60 p-5 px-6 border-b border-zinc-900 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400">
              <Activity className="w-4 h-4 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-bold text-sm text-zinc-100 uppercase tracking-wider font-mono">Live Node Monitoring & Pulse</h2>
                <span className="bg-cyan-500/10 text-cyan-400 text-[9px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded border border-cyan-500/20">
                  Online
                </span>
              </div>
              <p className="text-[10px] text-zinc-500 font-mono">Simulating workspace diagnostic metrics for: {activeProjectName}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Telemetry Metric Widgets Group */}
        <div className="grid grid-cols-2 md:grid-cols-4 border-b border-zinc-900 bg-zinc-950/40 divide-x divide-zinc-900 text-center">
          
          <div className="p-4 space-y-1">
            <div className="flex items-center justify-center gap-1.5 text-zinc-500 font-mono text-[9px] uppercase tracking-widest">
              <Cpu className="w-3.5 h-3.5 text-blue-400" />
              CPU Load Value
            </div>
            <div className="text-2xl font-black text-white font-mono tracking-tight">{cpuUsage}%</div>
            <div className="w-full bg-zinc-900 h-1 rounded-full overflow-hidden max-w-[80px] mx-auto">
              <div className="h-full bg-blue-500 transition-all duration-500" style={{ width: `${cpuUsage}%` }} />
            </div>
          </div>

          <div className="p-4 space-y-1">
            <div className="flex items-center justify-center gap-1.5 text-zinc-500 font-mono text-[9px] uppercase tracking-widest">
              <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
              Node Latency
            </div>
            <div className="text-2xl font-black text-cyan-400 font-mono tracking-tight">{latency}ms</div>
            <p className="text-[9px] text-emerald-500 font-mono">Edge Optimized Channel</p>
          </div>

          <div className="p-4 space-y-1">
            <div className="flex items-center justify-center gap-1.5 text-zinc-500 font-mono text-[9px] uppercase tracking-widest">
              <Layers className="w-3.5 h-3.5 text-amber-400" />
              Memory Pool
            </div>
            <div className="text-2xl font-black text-white font-mono tracking-tight">{memoryUsage.toFixed(1)}MB</div>
            <p className="text-[9px] text-zinc-500 font-mono">Quota limit: 1024MB</p>
          </div>

          <div className="p-4 space-y-1">
            <div className="flex items-center justify-center gap-1.5 text-zinc-500 font-mono text-[9px] uppercase tracking-widest">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Environment Score
            </div>
            <div className="text-2xl font-black text-emerald-400 font-mono tracking-tight">100%</div>
            <p className="text-[9px] text-emerald-500 font-mono">Verified JavaScript pass</p>
          </div>

        </div>

        {/* Floating Monitor Body Panels */}
        <div className="flex-1 overflow-hidden flex flex-col bg-zinc-950">
          
          <div className="flex items-center justify-between px-6 py-3.5 bg-zinc-900/20 border-b border-zinc-900/60">
            <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-500 font-bold">Real-time Container Signals Stream</span>
            <div className="flex items-center gap-2">
              <button 
                onClick={handleTriggerPing}
                className="px-3.5 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-xxs font-mono text-zinc-300 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Play className="w-3 h-3 text-cyan-400" />
                <span>Inject Probe Ping</span>
              </button>
              <button 
                onClick={handleReindex}
                disabled={isRefreshing}
                className="px-3.5 py-1.5 bg-zinc-900 border border-zinc-800 rounded-lg text-xxs font-mono text-zinc-300 flex items-center gap-1.5 transition-colors cursor-pointer enabled:hover:bg-zinc-800 disabled:opacity-50"
              >
                <RefreshCw className={`w-3 h-3 text-amber-400 ${isRefreshing ? "animate-spin" : ""}`} />
                <span>Index DB Relations</span>
              </button>
              <button 
                onClick={handleClear}
                className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-xxs font-mono text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
              >
                Clear logs
              </button>
            </div>
          </div>

          {/* Code/Terminal logs scroll container */}
          <div className="flex-1 overflow-y-auto p-6 font-mono text-xs space-y-2 select-text selection:bg-cyan-950/40">
            {logs.map((log, idx) => {
              let badgeColor = "text-zinc-500 bg-zinc-900 border-zinc-800";
              let msgColor = "text-zinc-300";
              if (log.type === "SUCCESS") {
                badgeColor = "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
                msgColor = "text-emerald-100";
              } else if (log.type === "WARN") {
                badgeColor = "text-amber-400 bg-amber-500/10 border-amber-500/20";
                msgColor = "text-amber-100";
              } else if (log.type === "SYSTEM") {
                badgeColor = "text-cyan-400 bg-cyan-500/10 border-cyan-500/20";
                msgColor = "text-cyan-100";
              }

              return (
                <div key={idx} className="flex items-start gap-3 border-l border-zinc-900 pl-3 leading-relaxed animate-slideUp">
                  <span className="text-[10px] text-zinc-650 tracking-wider shrink-0 mt-0.5">{log.timestamp}</span>
                  <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded border uppercase tracking-wider shrink-0 ${badgeColor}`}>
                    {log.type}
                  </span>
                  <span className={`flex-1 text-left ${msgColor}`}>{log.message}</span>
                </div>
              );
            })}
            <div ref={logsEndRef} />
          </div>

        </div>

        {/* Modal Footer status lines */}
        <div className="bg-zinc-900/40 p-4 border-t border-zinc-900 text-[10px] font-mono text-zinc-500 uppercase tracking-widest flex items-center justify-between">
          <div className="flex gap-4">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-ping" />
              SYS_LOAD: nominal
            </span>
            <span>NODE_CHANNEL: active (TLS)</span>
          </div>
          <div>CONSOLE // EX_ENGINEER_STUDIO</div>
        </div>

      </motion.div>
    </div>
  );
}

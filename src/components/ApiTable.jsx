import React, { useState } from "react";
import { Globe, ArrowUpRight, ArrowDownRight, Terminal, Loader2 } from "lucide-react";

export function ApiTable({ endpoints, onGenerateBoilerplate }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [generating, setGenerating] = useState(false);

  const getMethodBadge = (method) => {
    switch (method.toUpperCase()) {
      case "GET":
        return "bg-blue-500/15 text-blue-400 border-blue-500/20";
      case "POST":
        return "bg-emerald-500/15 text-emerald-400 border-emerald-500/20";
      case "PUT":
        return "bg-amber-500/15 text-amber-400 border-amber-500/20";
      case "DELETE":
        return "bg-red-500/15 text-red-450 border-red-500/20";
      default:
        return "bg-zinc-800 text-zinc-400 border-zinc-700/60";
    }
  };

  const handleGenerateClick = async () => {
    if (activeIdx === null || !endpoints[activeIdx] || !onGenerateBoilerplate) return;
    setGenerating(true);
    try {
      await onGenerateBoilerplate(endpoints[activeIdx]);
    } catch (err) {
      console.error("Failed to generate code for API Endpoint: ", err);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-6" id="api-table-wrapper">
      <div className="flex items-center gap-3 bg-zinc-900/40 border border-zinc-805 p-4 rounded-xl">
        <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 animate-pulse">
          <Globe className="w-5 h-5" id="api-globe-icon" />
        </div>
        <div>
          <h3 className="font-semibold text-zinc-100 text-sm">System Backend API Endpoints</h3>
          <p className="text-xs text-zinc-500 font-mono">Exposing RESTful entrypoints with structured payloads</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left endpoint selector */}
        <div className="lg:col-span-5 space-y-2.5">
          {endpoints.map((api, idx) => (
            <button
              key={api.path + idx}
              onClick={() => setActiveIdx(idx)}
              className={`w-full text-left p-3.5 rounded-xl border transition-all duration-150 flex items-center justify-between cursor-pointer ${
                activeIdx === idx
                  ? "bg-zinc-800/80 border-zinc-700 text-white shadow-md"
                  : "bg-zinc-900/30 hover:bg-zinc-850/60 text-zinc-300 border-zinc-855"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`font-mono text-xxs font-extrabold px-2 py-1 rounded border tracking-wider ${getMethodBadge(api.method)}`}>
                  {api.method}
                </span>
                <span className="font-mono text-xs font-semibold text-zinc-200 truncate max-w-[180px]">
                  {api.path}
                </span>
              </div>
              <div className="text-[10px] text-zinc-500 font-mono">
                {activeIdx === idx ? "Active View" : "Inspect"}
              </div>
            </button>
          ))}
        </div>

        {/* Right payload inspect controller */}
        <div className="lg:col-span-7 bg-zinc-950/40 border border-zinc-800 rounded-xl overflow-hidden p-5 flex flex-col justify-between">
          {activeIdx !== null && endpoints[activeIdx] ? (
            <div className="space-y-5 animate-fadeIn">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded border ${getMethodBadge(endpoints[activeIdx].method)}`}>
                    {endpoints[activeIdx].method}
                  </span>
                  <span className="font-mono text-sm font-bold text-white">
                    {endpoints[activeIdx].path}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                  {endpoints[activeIdx].description}
                </p>
              </div>

              {/* Request Payload console */}
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xxs tracking-widest font-extrabold text-zinc-500 uppercase font-mono">
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
                  Request Body Payload
                </div>
                <pre className="p-3.5 bg-zinc-900 text-zinc-300 text-xxs font-mono rounded-lg overflow-x-auto max-h-[140px] border border-zinc-800/80 leading-relaxed">
                  {endpoints[activeIdx].requestBody}
                </pre>
              </div>

              {/* Response Payload console */}
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xxs tracking-widest font-extrabold text-zinc-500 uppercase font-mono">
                  <ArrowDownRight className="w-3.5 h-3.5 text-cyan-400" />
                  Response Output Payload
                </div>
                <pre className="p-3.5 bg-zinc-950 text-cyan-400 text-xxs font-mono rounded-lg overflow-x-auto max-h-[180px] border border-zinc-900/80 leading-relaxed">
                  {endpoints[activeIdx].responsePayload}
                </pre>
              </div>

              {/* API Code Generator Button */}
              {onGenerateBoilerplate && (
                <div className="pt-4 border-t border-zinc-900/60 flex justify-end">
                  <button
                    onClick={handleGenerateClick}
                    disabled={generating}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold font-sans flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      generating
                        ? "bg-zinc-900 text-zinc-650 border border-zinc-850 cursor-not-allowed"
                        : "accent-gradient hover:opacity-95 text-white shadow-md shadow-blue-500/10 active:scale-[0.99]"
                    }`}
                  >
                    {generating ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
                        <span>Formulating API Code...</span>
                      </>
                    ) : (
                      <>
                        <Terminal className="w-4 h-4 text-cyan-300 animate-pulse" />
                        <span>AI Create API Route Handler</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="h-48 flex items-center justify-center flex-col text-zinc-550 space-y-2 font-mono">
              <Terminal className="w-8 h-8 text-zinc-700 animate-pulse" />
              <p className="text-xs">Select an API Endpoint from the list to view specifications</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

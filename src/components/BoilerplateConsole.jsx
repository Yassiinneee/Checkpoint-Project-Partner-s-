import React, { useState } from "react";
import { Terminal, Copy, Check, Download, X, Code } from "lucide-react";

export function BoilerplateConsole({ markdown, taskTitle, filesInvolved, onClose }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    // Copy markdown code block or content to clipboard
    navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    // Determine fileName based on filesInvolved
    const fileName = filesInvolved && filesInvolved.length > 0 
      ? filesInvolved[0].replace(/\//g, "_") 
      : "boilerplate.txt";
      
    const blob = new Blob([markdown], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn" id="boilerplate-modal">
      <div className="bg-slate-950 border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Terminal Header */}
        <div className="bg-slate-900 border-b border-slate-800 px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* macOS styled system dots */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button onClick={onClose} className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors" title="Close" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
            </div>
            <div className="h-4 w-[1px] bg-slate-800 hidden sm:block" />
            <div className="flex items-center gap-2 text-slate-400">
              <Terminal className="w-4 h-4 text-emerald-500" />
              <span className="font-mono text-xs truncate max-w-[200px] md:max-w-none text-slate-300">
                {taskTitle} — Boilerplate Engine
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {filesInvolved && filesInvolved.length > 0 && (
              <span className="hidden md:inline font-mono text-[10px] text-emerald-400 bg-emerald-950/40 border border-emerald-900/60 px-2 py-0.5 rounded">
                Target: {filesInvolved[0]}
              </span>
            )}
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Toolbar Details */}
        <div className="bg-slate-905 border-b border-slate-900 px-5 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <Code className="w-4 h-4 text-blue-500" />
            <span>Files Created: <strong className="text-slate-200 font-mono text-xxs">{(filesInvolved || ["N/A"]).join(", ")}</strong></span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="bg-slate-800 hover:bg-slate-700 hover:text-white px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition-colors text-slate-200 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-[11px]">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-[11px]">Copy Raw Code</span>
                </>
              )}
            </button>

            <button
              onClick={handleDownload}
              className="bg-emerald-600 hover:bg-emerald-500 hover:text-white px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition-colors text-white cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="text-[11px]">Download Boilerplate</span>
            </button>
          </div>
        </div>

        {/* Console Terminal Content */}
        <div className="p-6 overflow-y-auto flex-1 font-mono text-xs text-slate-300 leading-relaxed bg-slate-950">
          <div className="markdown-body select-text">
            {markdown.split("\n").map((line, idx) => {
              const isHeader = line.startsWith("#");
              const isCodeLine = line.startsWith("```");
              
              if (isHeader) {
                return <h4 key={idx} className="text-emerald-400 font-bold border-b border-slate-900 pb-1.5 my-3">{line}</h4>;
              }
              if (isCodeLine) {
                return <div key={idx} className="text-slate-500 my-1 py-0.5 select-none font-semibold uppercase text-[10px]">{line}</div>;
              }
              
              return (
                <div key={idx} className={`${line.trim().startsWith("//") || line.trim().startsWith("/*") || line.trim().startsWith("*") ? "text-slate-500 italic" : "text-slate-300"}`}>
                  {line}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

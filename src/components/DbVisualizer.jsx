import React from "react";
import { Database, Link2, KeyRound } from "lucide-react";

export function DbVisualizer({ schema }) {
  return (
    <div className="space-y-6" id="db-visualizer-container">
      <div className="flex items-center justify-between bg-zinc-900/40 border border-zinc-800 p-4 rounded-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400">
            <Database className="w-5 h-5 animate-pulse" id="db-visual-icon" />
          </div>
          <div>
            <h3 className="font-semibold text-zinc-100 text-sm">Active Database Subsystem</h3>
            <span className="text-xs text-zinc-500 font-mono">{schema.databaseType} Engine</span>
          </div>
        </div>
        <div className="text-xs font-mono px-3 py-1 bg-zinc-800 rounded-full text-zinc-300">
          {schema.entities.length} Collection{schema.entities.length === 1 ? "" : "s"} Defined
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {schema.entities.map((entity, index) => (
          <div 
            key={entity.name + index} 
            className="bg-zinc-950/40 border border-zinc-800 hover:border-zinc-700/85 rounded-2xl overflow-hidden transition-all duration-200 flex flex-col shadow-lg"
            id={`db-card-${entity.name.toLowerCase()}`}
          >
            {/* Header */}
            <div className="bg-zinc-900/60 border-b border-zinc-900 p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.6)]" />
                <span className="font-mono font-bold text-zinc-100 text-sm">{entity.name}</span>
              </div>
              <span className="text-xxs font-mono uppercase tracking-widest text-zinc-500">
                {entity.fields.length} Columns
              </span>
            </div>

            {/* Description */}
            <div className="p-3 bg-zinc-900/20 border-b border-zinc-900">
              <p className="text-xs text-zinc-400 leading-relaxed italic">
                {entity.description}
              </p>
            </div>

            {/* Fields List */}
            <div className="p-4 space-y-3 flex-1 bg-zinc-950/20">
              <div className="text-[9px] uppercase tracking-widest font-extrabold text-zinc-500 font-mono mb-2">
                Fields & Data Schema
              </div>
              
              <div className="space-y-2">
                {entity.fields.map((field, fIdx) => {
                  const isPrimary = field.name === "id" || field.name === "_id";
                  return (
                    <div 
                      key={field.name + fIdx} 
                      className={`flex items-start justify-between p-2.5 rounded-xl text-xs transition-colors ${
                        isPrimary 
                          ? 'bg-amber-500/5 border border-amber-500/10 text-zinc-200' 
                          : 'hover:bg-zinc-900/30'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        {isPrimary ? (
                          <KeyRound className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                        ) : (
                          <div className="w-1.5 h-1.5 rounded-full bg-zinc-700 mt-1.5 shrink-0" />
                        )}
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono font-bold text-zinc-200">{field.name}</span>
                            {field.required && (
                              <span className="text-amber-500 text-xxs font-mono" title="Required">*</span>
                            )}
                          </div>
                          <p className="text-xxs text-zinc-400 leading-normal mt-0.5 max-w-[200px]">
                            {field.description}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-zinc-400 text-[10px] bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800 shrink-0">
                        {field.type}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Relations footer */}
            {entity.relations && entity.relations.length > 0 && (
              <div className="bg-zinc-900/30 p-3.5 border-t border-zinc-900 text-xxs font-mono text-zinc-400 flex items-center gap-2">
                <Link2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <div className="flex flex-col gap-0.5 w-full overflow-hidden">
                  <div className="text-[9px] uppercase tracking-widest text-zinc-555 font-bold">Relations</div>
                  <div className="truncate text-zinc-300 font-mono">
                    {entity.relations.join(" • ")}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

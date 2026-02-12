import React from 'react';
import { ArchitectResponse, PPTConfig } from '../types';
import EmptyState from './EmptyState';

interface ResultPanelProps {
  result: ArchitectResponse | null;
  config: PPTConfig;
  isLoading: boolean;
  copied: boolean;
  onCopy: () => void;
  resultRef: React.RefObject<HTMLDivElement | null>;
}

export default function ResultPanel({ result, config, isLoading, copied, onCopy, resultRef }: ResultPanelProps) {
  return (
    <main className="flex-1 lg:overflow-y-auto panel-scroll relative transition-colors duration-300">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute -top-[15%] -right-[10%] w-[40%] h-[40%] bg-gradient-to-bl from-indigo-50/50 dark:from-indigo-950/20 to-violet-50/30 dark:to-violet-950/10 rounded-full blur-[80px]" />
        <div className="absolute -bottom-[10%] -left-[5%] w-[30%] h-[30%] bg-gradient-to-tr from-violet-50/40 dark:from-violet-950/15 to-transparent rounded-full blur-[60px]" />
      </div>

      <div ref={resultRef} className="relative p-6 lg:p-8 xl:p-10">
        {result ? (
          <ResultContent result={result} config={config} copied={copied} onCopy={onCopy} />
        ) : (
          <EmptyState isLoading={isLoading} />
        )}
      </div>
    </main>
  );
}

/* ─── Result Content (shown after generation) ─── */
function ResultContent({ result, config, copied, onCopy }: {
  result: ArchitectResponse;
  config: PPTConfig;
  copied: boolean;
  onCopy: () => void;
}) {
  return (
    <div className="space-y-6">
      {/* Architecture Reasoning */}
      <div className="architecture-card bg-white dark:bg-slate-800/80 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700/50 relative overflow-hidden transition-colors duration-300">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-indigo-50 dark:from-indigo-900/20 to-transparent rounded-bl-full opacity-60 pointer-events-none" aria-hidden="true" />
        <div className="relative">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-1 h-6 bg-gradient-to-b from-indigo-600 to-violet-500 rounded-full" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">架构逻辑解析</h2>
          </div>
          <div className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed font-medium bg-indigo-50/30 dark:bg-indigo-950/20 p-4 rounded-xl border border-indigo-100/50 dark:border-indigo-800/30">
            {result.architectureReasoning}
          </div>
        </div>
      </div>

      {/* Master Prompt */}
      <div className="master-prompt-card glass-card-dark rounded-2xl p-6 relative overflow-hidden">
        {/* Sweep shine effect */}
        <div className="sweep-shine" aria-hidden="true" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-600/8 rounded-full blur-[100px] -mr-48 -mt-48 pointer-events-none" aria-hidden="true" />

        <div className="relative z-10">
          {/* Header */}
          <div className="master-prompt-header flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">Master Prompt</h2>
              <p className="master-prompt-badge bg-gradient-to-r from-indigo-400/70 via-violet-400/70 to-indigo-400/70 text-gradient font-semibold text-[9px] uppercase tracking-[0.2em] mt-0.5">Architect Blueprint</p>
            </div>
            <CopyButton copied={copied} onCopy={onCopy} />
          </div>

          {/* Code Block */}
          <div className="master-prompt-code bg-black/30 backdrop-blur-xl rounded-xl p-5 border border-white/5 ring-1 ring-white/[0.03]">
            <div className="max-h-[60vh] overflow-y-auto custom-scrollbar pr-3">
              <code className="text-indigo-200/80 whitespace-pre-wrap font-mono text-[12px] leading-[1.9] block">
                {result.masterPrompt}
              </code>
            </div>
          </div>

          {/* Footer Tags */}
          <div className="master-prompt-footer mt-5 pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {[config.category, config.style, config.language].map((tag, idx) => (
                <span key={idx} className="master-prompt-tag px-2.5 py-1 bg-white/5 rounded-md text-[9px] text-indigo-300/70 font-semibold uppercase tracking-wider border border-white/5" style={{ animationDelay: `${0.8 + idx * 0.1}s` }}>
                  {tag.toString().split(' ')[0]}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2 opacity-50">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-slate-400 font-semibold tracking-wider text-[9px] uppercase">Finalized</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Copy Button ─── */
function CopyButton({ copied, onCopy }: { copied: boolean; onCopy: () => void }) {
  return (
    <button
      onClick={onCopy}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200 transform active:scale-95 cursor-pointer ${
        copied
          ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/30'
          : 'bg-white/8 text-white/70 hover:bg-white/15 hover:text-white border border-white/10'
      }`}
    >
      {copied ? (
        <>
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
          已复制
        </>
      ) : (
        <>
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
          复制
        </>
      )}
    </button>
  );
}

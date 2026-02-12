import React from 'react';

interface EmptyStateProps {
  isLoading: boolean;
}

const STEPS = [
  {
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
      </svg>
    ),
    label: '选择原型',
  },
  {
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
      </svg>
    ),
    label: '配置风格',
  },
  {
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
      </svg>
    ),
    label: '生成 Prompt',
  },
];

export default function EmptyState({ isLoading }: EmptyStateProps) {
  if (isLoading) {
    return <LoadingView />;
  }

  return (
    <div className="flex flex-col items-center justify-center py-20 lg:py-0 lg:min-h-[calc(100vh-3.5rem)] text-center px-8">
      {/* Geometric icon */}
      <div className="relative mb-8">
        <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-indigo-100 dark:from-indigo-900/40 to-violet-100 dark:to-violet-900/30 flex items-center justify-center animate-float-slow">
          <svg className="w-10 h-10 text-indigo-500/60 dark:text-indigo-400/50" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5" />
          </svg>
        </div>
        {/* Orbiting dots */}
        <div className="absolute -top-2 -right-2 w-4 h-4 bg-indigo-200 dark:bg-indigo-700 rounded-full animate-pulse-soft" />
        <div className="absolute -bottom-1 -left-3 w-3 h-3 bg-violet-200 dark:bg-violet-700 rounded-full animate-pulse-soft" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 -right-5 w-2 h-2 bg-indigo-300 dark:bg-indigo-600 rounded-full animate-pulse-soft" style={{ animationDelay: '2s' }} />
      </div>

      {/* Text */}
      <div className="max-w-sm space-y-3">
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 tracking-tight">
          构建你的 Master Prompt
        </h3>
        <p className="text-sm text-slate-400 dark:text-slate-500 leading-relaxed font-medium">
          在左侧面板配置你的项目参数，点击生成按钮后，结构化的 Prompt 将在此呈现。
        </p>
      </div>

      {/* Workflow steps */}
      <div className="mt-10 grid grid-cols-3 gap-4 max-w-xs">
        {STEPS.map((step, i) => (
          <div key={i} className="flex flex-col items-center gap-2 text-center">
            <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/50 flex items-center justify-center text-slate-400 dark:text-slate-500">
              {step.icon}
            </div>
            <span className="text-[9px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{step.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Sophisticated Loading View ─── */
function LoadingView() {
  return (
    <div className="flex flex-col items-center justify-center py-20 lg:py-0 lg:min-h-[calc(100vh-3.5rem)] text-center px-8 animate-fade-in">
      {/* Morphing orb with orbiting particles */}
      <div className="relative w-24 h-24 mb-10">
        {/* Central morphing shape */}
        <div className="absolute inset-2 loading-orb bg-gradient-to-br from-indigo-500/20 to-violet-500/20 dark:from-indigo-400/15 dark:to-violet-400/15 backdrop-blur-sm" />
        <div className="absolute inset-4 loading-orb bg-gradient-to-br from-indigo-500/30 to-violet-500/25 dark:from-indigo-400/20 dark:to-violet-400/15" style={{ animationDelay: '-2s' }} />
        {/* Center icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg className="w-7 h-7 text-indigo-500 dark:text-indigo-400 animate-pulse" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
          </svg>
        </div>
        {/* Orbiting particles */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="loading-orbit-dot w-2 h-2 bg-indigo-400 dark:bg-indigo-300 rounded-full" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="loading-orbit-dot-reverse w-1.5 h-1.5 bg-violet-400 dark:bg-violet-300 rounded-full" />
        </div>
      </div>

      {/* Text */}
      <div className="max-w-sm space-y-2 mb-8">
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 tracking-tight">
          架构推演中
        </h3>
        <p className="text-sm text-slate-400 dark:text-slate-500 leading-relaxed font-medium">
          AI 正在分析你的配置并生成最优架构方案...
        </p>
      </div>

      {/* Skeleton preview */}
      <div className="w-full max-w-md space-y-3">
        <div className="h-3 rounded-full bg-slate-100 dark:bg-slate-800 skeleton-shimmer" />
        <div className="h-3 rounded-full bg-slate-100 dark:bg-slate-800 skeleton-shimmer w-4/5" style={{ animationDelay: '0.15s' }} />
        <div className="h-3 rounded-full bg-slate-100 dark:bg-slate-800 skeleton-shimmer w-3/5" style={{ animationDelay: '0.3s' }} />
        <div className="h-8 mt-4" />
        <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 skeleton-shimmer w-full" style={{ animationDelay: '0.45s' }} />
        <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 skeleton-shimmer w-5/6" style={{ animationDelay: '0.6s' }} />
        <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 skeleton-shimmer w-2/3" style={{ animationDelay: '0.75s' }} />
      </div>
    </div>
  );
}

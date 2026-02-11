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
  return (
    <div className="flex flex-col items-center justify-center py-20 lg:py-0 lg:min-h-[calc(100vh-3.5rem)] text-center px-8">
      {/* Geometric icon */}
      <div className="relative mb-8">
        <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center animate-float-slow">
          <svg className="w-10 h-10 text-indigo-500/60" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5" />
          </svg>
        </div>
        {/* Orbiting dots */}
        <div className="absolute -top-2 -right-2 w-4 h-4 bg-indigo-200 rounded-full animate-pulse-soft" />
        <div className="absolute -bottom-1 -left-3 w-3 h-3 bg-violet-200 rounded-full animate-pulse-soft" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 -right-5 w-2 h-2 bg-indigo-300 rounded-full animate-pulse-soft" style={{ animationDelay: '2s' }} />
      </div>

      {/* Text */}
      <div className="max-w-sm space-y-3">
        <h3 className="text-lg font-bold text-slate-800 tracking-tight">
          {isLoading ? '架构推演中...' : '构建你的 Master Prompt'}
        </h3>
        <p className="text-sm text-slate-400 leading-relaxed font-medium">
          {isLoading
            ? 'AI 正在分析你的配置并生成最优架构方案，请稍候...'
            : '在左侧面板配置你的项目参数，点击生成按钮后，结构化的 Prompt 将在此呈现。'
          }
        </p>
      </div>

      {/* Workflow steps */}
      {!isLoading && (
        <div className="mt-10 grid grid-cols-3 gap-4 max-w-xs">
          {STEPS.map((step, i) => (
            <div key={i} className="flex flex-col items-center gap-2 text-center">
              <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400">
                {step.icon}
              </div>
              <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider">{step.label}</span>
            </div>
          ))}
        </div>
      )}

      {/* Loading dots */}
      {isLoading && (
        <div className="mt-8 flex gap-1">
          {[0, 150, 300].map((delay) => (
            <div key={delay} className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: `${delay}ms` }} />
          ))}
        </div>
      )}
    </div>
  );
}

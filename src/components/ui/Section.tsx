import React from 'react';

const GRADIENT_MAP: Record<string, string> = {
  '01': 'from-indigo-600 to-indigo-700',
  '02': 'from-violet-600 to-violet-700',
  '03': 'from-slate-700 to-slate-800 dark:from-slate-500 dark:to-slate-600',
};

interface SectionProps {
  number: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export default function Section({ number, title, subtitle, children }: SectionProps) {
  const gradient = GRADIENT_MAP[number] || 'from-slate-600 to-slate-700';

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <span className={`flex-shrink-0 w-8 h-8 bg-gradient-to-br ${gradient} text-white rounded-lg flex items-center justify-center text-[10px] font-bold shadow-sm`}>
          {number}
        </span>
        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100 tracking-tight">{title}</h2>
          <p className="text-[9px] text-slate-400 dark:text-slate-500 font-medium uppercase tracking-[0.1em]">{subtitle}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

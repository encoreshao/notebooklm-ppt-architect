import React from 'react';

export default function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="block text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-[0.1em]">
      {children}
    </label>
  );
}

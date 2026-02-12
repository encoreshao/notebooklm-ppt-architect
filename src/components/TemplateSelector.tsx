
import React from 'react';
import { PPTTemplate } from '../types';

interface TemplateSelectorProps {
  currentTemplate: PPTTemplate;
  customUrl: string;
  onTemplateSelect: (template: PPTTemplate) => void;
  onCustomUrlChange: (url: string) => void;
}

const templates = [
  { id: PPTTemplate.SimpleLight, bg: 'bg-white dark:bg-slate-200', accent: 'bg-slate-200 dark:bg-slate-400', label: 'Light', border: 'border-slate-200 dark:border-slate-500' },
  { id: PPTTemplate.Focus, bg: 'bg-slate-800', accent: 'bg-slate-500', label: 'Focus', border: 'border-slate-700' },
  { id: PPTTemplate.Streamline, bg: 'bg-blue-600', accent: 'bg-blue-300', label: 'Stream', border: 'border-blue-500' },
  { id: PPTTemplate.Geometric, bg: 'bg-indigo-900', accent: 'bg-indigo-500', label: 'Geo', border: 'border-indigo-700' },
  { id: PPTTemplate.Impact, bg: 'bg-rose-600', accent: 'bg-rose-300', label: 'Impact', border: 'border-rose-500' },
  { id: PPTTemplate.Swiss, bg: 'bg-white dark:bg-slate-200', accent: 'bg-red-500', label: 'Swiss', border: 'border-slate-200 dark:border-slate-500' },
  { id: PPTTemplate.ModernWriter, bg: 'bg-emerald-50 dark:bg-emerald-900', accent: 'bg-emerald-400', label: 'Writer', border: 'border-emerald-200 dark:border-emerald-700' },
  { id: PPTTemplate.Material, bg: 'bg-amber-50 dark:bg-amber-900', accent: 'bg-amber-400', label: 'Material', border: 'border-amber-200 dark:border-amber-700' },
  { id: PPTTemplate.Custom, bg: 'bg-slate-900', accent: 'bg-indigo-500', label: 'URL', border: 'border-slate-700' },
];

const TemplateSelector: React.FC<TemplateSelectorProps> = ({ currentTemplate, customUrl, onTemplateSelect, onCustomUrlChange }) => {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-5 gap-2">
        {templates.map((tpl) => {
          const isActive = currentTemplate === tpl.id;
          return (
            <button
              key={tpl.id}
              type="button"
              onClick={() => onTemplateSelect(tpl.id)}
              className={`group flex flex-col items-center gap-1.5 transition-all duration-200 cursor-pointer ${
                isActive ? '' : 'opacity-40 hover:opacity-80'
              }`}
            >
              <div className={`w-full aspect-[16/10] rounded-md border overflow-hidden relative ${tpl.bg} ${
                isActive ? 'ring-2 ring-indigo-500 ring-offset-1 dark:ring-offset-slate-900 border-indigo-400 shadow-sm' : `${tpl.border}`
              }`}>
                {tpl.id === PPTTemplate.Custom ? (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg className="w-3 h-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.828a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                  </div>
                ) : (
                  <div className="p-1.5 h-full flex flex-col justify-between">
                    <div className={`h-px w-4 rounded-full ${tpl.accent}`} />
                    <div className="space-y-0.5">
                      <div className={`h-px w-5 rounded-full ${tpl.accent} opacity-60`} />
                      <div className={`h-px w-3 rounded-full ${tpl.accent} opacity-40`} />
                    </div>
                  </div>
                )}
              </div>
              <span className={`text-[8px] font-semibold uppercase tracking-wide transition-colors duration-200 ${
                isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500'
              }`}>
                {tpl.label}
              </span>
            </button>
          );
        })}
      </div>

      {currentTemplate === PPTTemplate.Custom && (
        <div className="animate-slide-down">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </div>
            <input
              type="url"
              id="custom-url"
              placeholder="Google Slides URL..."
              className="w-full pl-9 pr-3 py-2.5 bg-slate-50/80 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-medium focus:ring-2 focus:ring-indigo-500/10 dark:focus:ring-indigo-500/20 focus:border-indigo-400 dark:focus:border-indigo-600 focus:bg-white dark:focus:bg-slate-800 outline-none transition-all duration-200 placeholder:text-slate-300 dark:placeholder:text-slate-600 text-slate-700 dark:text-slate-200"
              value={customUrl}
              onChange={(e) => onCustomUrlChange(e.target.value)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default TemplateSelector;

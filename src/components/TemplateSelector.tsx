import React from 'react';
import { PPTTemplate } from '../types';

interface TemplateSelectorProps {
  currentTemplate: PPTTemplate;
  customUrl: string;
  onTemplateSelect: (template: PPTTemplate) => void;
  onCustomUrlChange: (url: string) => void;
}

/* ─── Each template has a unique mini-slide preview ─── */

function SlideSimpleLight() {
  return (
    <div className="w-full h-full bg-white dark:bg-slate-100 p-2 flex flex-col">
      <div className="h-[3px] w-8 rounded-full bg-slate-300 mb-auto" />
      <div className="space-y-[2px]">
        <div className="h-[2px] w-full rounded-full bg-slate-200" />
        <div className="h-[2px] w-3/4 rounded-full bg-slate-200" />
        <div className="h-[2px] w-1/2 rounded-full bg-slate-150 opacity-60" />
      </div>
    </div>
  );
}

function SlideFocus() {
  return (
    <div className="w-full h-full bg-slate-800 p-2 flex flex-col items-center justify-center gap-1.5">
      <div className="h-[3px] w-10 rounded-full bg-white/80" />
      <div className="h-[1px] w-14 bg-slate-600" />
      <div className="space-y-[2px] w-full px-1">
        <div className="h-[2px] w-full rounded-full bg-slate-600" />
        <div className="h-[2px] w-4/5 rounded-full bg-slate-700 mx-auto" />
      </div>
    </div>
  );
}

function SlideStreamline() {
  return (
    <div className="w-full h-full bg-white dark:bg-blue-50 flex flex-col">
      <div className="h-[5px] w-full bg-gradient-to-r from-blue-600 to-blue-400" />
      <div className="flex-1 p-1.5 flex flex-col justify-between">
        <div className="h-[2px] w-7 rounded-full bg-blue-500" />
        <div className="space-y-[2px]">
          <div className="h-[2px] w-full rounded-full bg-blue-200" />
          <div className="h-[2px] w-3/4 rounded-full bg-blue-100" />
        </div>
      </div>
    </div>
  );
}

function SlideGeometric() {
  return (
    <div className="w-full h-full bg-indigo-900 p-1.5 flex flex-col relative overflow-hidden">
      {/* Geometric accent shapes */}
      <div className="absolute -top-1 -right-1 w-5 h-5 border border-indigo-500/40 rotate-45" />
      <div className="absolute bottom-0 left-0 w-3 h-3 bg-indigo-600/30" />
      <div className="mt-auto space-y-[2px]">
        <div className="h-[3px] w-8 rounded-sm bg-indigo-400" />
        <div className="h-[2px] w-full rounded-full bg-indigo-700" />
        <div className="h-[2px] w-2/3 rounded-full bg-indigo-800" />
      </div>
    </div>
  );
}

function SlideImpact() {
  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex-1 bg-rose-600 p-1.5 flex items-end">
        <div className="h-[3px] w-10 rounded-full bg-white/90" />
      </div>
      <div className="h-[40%] bg-white dark:bg-rose-50 p-1.5 flex flex-col justify-end">
        <div className="space-y-[2px]">
          <div className="h-[2px] w-full rounded-full bg-rose-200" />
          <div className="h-[2px] w-3/5 rounded-full bg-rose-100" />
        </div>
      </div>
    </div>
  );
}

function SlideSwiss() {
  return (
    <div className="w-full h-full bg-white dark:bg-slate-100 p-1.5 flex gap-1.5">
      <div className="w-[3px] rounded-full bg-red-500 flex-shrink-0" />
      <div className="flex-1 flex flex-col justify-between">
        <div className="space-y-[3px]">
          <div className="h-[3px] w-8 rounded-sm bg-slate-800" />
          <div className="h-[1px] w-full bg-slate-200" />
        </div>
        <div className="space-y-[2px]">
          <div className="h-[2px] w-full rounded-full bg-slate-200" />
          <div className="h-[2px] w-4/5 rounded-full bg-slate-150" />
        </div>
      </div>
    </div>
  );
}

function SlideModernWriter() {
  return (
    <div className="w-full h-full bg-emerald-50 dark:bg-emerald-950/60 p-2 flex flex-col justify-between">
      <div className="space-y-[3px]">
        <div className="h-[3px] w-10 rounded-sm bg-emerald-700 dark:bg-emerald-400" />
        <div className="h-[1px] w-6 bg-emerald-300 dark:bg-emerald-600" />
      </div>
      <div className="space-y-[2px]">
        <div className="h-[2px] w-full rounded-full bg-emerald-200 dark:bg-emerald-800" />
        <div className="h-[2px] w-full rounded-full bg-emerald-200 dark:bg-emerald-800" />
        <div className="h-[2px] w-2/3 rounded-full bg-emerald-100 dark:bg-emerald-900" />
      </div>
    </div>
  );
}

function SlideMaterial() {
  return (
    <div className="w-full h-full bg-amber-50 dark:bg-amber-950/40 p-1.5 flex flex-col gap-1">
      <div className="h-[4px] w-full rounded-sm bg-amber-400" />
      <div className="flex-1 rounded-sm bg-white dark:bg-amber-100/50 shadow-[0_0.5px_1px_rgba(0,0,0,0.1)] p-1 flex flex-col justify-between">
        <div className="h-[2px] w-6 rounded-full bg-amber-300" />
        <div className="space-y-[2px]">
          <div className="h-[2px] w-full rounded-full bg-amber-200" />
          <div className="h-[2px] w-3/4 rounded-full bg-amber-100" />
        </div>
      </div>
    </div>
  );
}

function SlideCustom() {
  return (
    <div className="w-full h-full bg-slate-900 flex items-center justify-center">
      <div className="flex flex-col items-center gap-1">
        <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.828a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
        </svg>
        <div className="h-[2px] w-5 rounded-full bg-indigo-500/40" />
      </div>
    </div>
  );
}

const templates: {
  id: PPTTemplate;
  label: string;
  desc: string;
  preview: React.FC;
}[] = [
  { id: PPTTemplate.SimpleLight, label: 'Light', desc: '极简明快', preview: SlideSimpleLight },
  { id: PPTTemplate.Focus, label: 'Focus', desc: '商务焦点', preview: SlideFocus },
  { id: PPTTemplate.Streamline, label: 'Stream', desc: '流线型', preview: SlideStreamline },
  { id: PPTTemplate.Geometric, label: 'Geometric', desc: '几何现代', preview: SlideGeometric },
  { id: PPTTemplate.Impact, label: 'Impact', desc: '强力冲击', preview: SlideImpact },
  { id: PPTTemplate.Swiss, label: 'Swiss', desc: '瑞式排版', preview: SlideSwiss },
  { id: PPTTemplate.ModernWriter, label: 'Writer', desc: '现代文案', preview: SlideModernWriter },
  { id: PPTTemplate.Material, label: 'Material', desc: '谷歌拟物', preview: SlideMaterial },
  { id: PPTTemplate.Custom, label: 'Custom', desc: '自定义 URL', preview: SlideCustom },
];

const TemplateSelector: React.FC<TemplateSelectorProps> = ({ currentTemplate, customUrl, onTemplateSelect, onCustomUrlChange }) => {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2">
        {templates.map((tpl) => {
          const isActive = currentTemplate === tpl.id;
          const Preview = tpl.preview;
          return (
            <button
              key={tpl.id}
              type="button"
              onClick={() => onTemplateSelect(tpl.id)}
              className={`group flex flex-col items-stretch gap-1.5 transition-all duration-200 cursor-pointer rounded-lg ${
                isActive ? '' : 'opacity-50 hover:opacity-85'
              }`}
            >
              {/* Slide preview */}
              <div className={`aspect-[16/10] rounded-lg border overflow-hidden transition-all duration-200 ${
                isActive
                  ? 'ring-2 ring-indigo-500 ring-offset-2 dark:ring-offset-slate-900 border-indigo-400 shadow-md shadow-indigo-100 dark:shadow-indigo-950/50'
                  : 'border-slate-200 dark:border-slate-700 group-hover:border-slate-300 dark:group-hover:border-slate-600 group-hover:shadow-sm'
              }`}>
                <Preview />
              </div>
              {/* Label + description */}
              <div className="text-center px-0.5">
                <div className={`text-[10px] font-bold leading-tight transition-colors duration-200 ${
                  isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-400'
                }`}>
                  {tpl.label}
                </div>
                <div className={`text-[8px] font-medium leading-tight transition-colors duration-200 ${
                  isActive ? 'text-indigo-500/70 dark:text-indigo-400/60' : 'text-slate-400 dark:text-slate-500'
                }`}>
                  {tpl.desc}
                </div>
              </div>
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

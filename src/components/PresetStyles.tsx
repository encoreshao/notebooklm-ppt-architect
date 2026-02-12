
import React from 'react';
import { PPTStyle } from '../types';

interface PresetStylesProps {
  currentStyle: PPTStyle;
  onStyleSelect: (style: PPTStyle) => void;
}

const styles = [
  {
    id: PPTStyle.McKinsey,
    label: 'McKinsey',
    subtitle: '麦肯锡',
    description: '结论先行',
    gradient: 'from-blue-600 to-blue-700',
    activeBg: 'bg-blue-50 dark:bg-blue-950/40',
    activeText: 'text-blue-700 dark:text-blue-300',
    activeBorder: 'border-blue-200 dark:border-blue-800',
  },
  {
    id: PPTStyle.Goldman,
    label: 'Goldman',
    subtitle: '高盛',
    description: '数据导向',
    gradient: 'from-slate-700 to-slate-900',
    activeBg: 'bg-slate-50 dark:bg-slate-800/60',
    activeText: 'text-slate-700 dark:text-slate-300',
    activeBorder: 'border-slate-300 dark:border-slate-600',
  },
  {
    id: PPTStyle.Jobs,
    label: 'Steve Jobs',
    subtitle: '乔布斯',
    description: '视觉叙事',
    gradient: 'from-indigo-600 to-violet-600',
    activeBg: 'bg-indigo-50 dark:bg-indigo-950/40',
    activeText: 'text-indigo-700 dark:text-indigo-300',
    activeBorder: 'border-indigo-200 dark:border-indigo-800',
  },
  {
    id: PPTStyle.Consultant,
    label: 'Consultant',
    subtitle: '咨询',
    description: '闭环方案',
    gradient: 'from-violet-600 to-purple-700',
    activeBg: 'bg-violet-50 dark:bg-violet-950/40',
    activeText: 'text-violet-700 dark:text-violet-300',
    activeBorder: 'border-violet-200 dark:border-violet-800',
  },
];

const PresetStyles: React.FC<PresetStylesProps> = ({ currentStyle, onStyleSelect }) => {
  return (
    <div className="grid grid-cols-2 gap-2">
      {styles.map((style) => {
        const isActive = currentStyle === style.id;
        return (
          <button
            key={style.id}
            type="button"
            onClick={() => onStyleSelect(style.id)}
            className={`group relative p-3 rounded-xl border transition-all duration-200 ease-out text-left cursor-pointer overflow-hidden ${
              isActive
                ? `${style.activeBorder} ${style.activeBg}`
                : 'border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800/40 hover:border-slate-200 dark:hover:border-slate-600 hover:bg-slate-50/50 dark:hover:bg-slate-700/40'
            }`}
          >
            {/* Top accent */}
            <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${style.gradient} transition-opacity duration-200 ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-30'}`} />

            <div className="flex items-center gap-2.5">
              <div className={`flex-shrink-0 w-2 h-2 rounded-full bg-gradient-to-br ${style.gradient} transition-all duration-200 ${isActive ? 'scale-100' : 'scale-75 opacity-40'}`} />
              <div className="min-w-0">
                <div className="flex items-baseline gap-1.5">
                  <span className={`font-semibold text-xs transition-colors duration-200 ${isActive ? style.activeText : 'text-slate-700 dark:text-slate-300'}`}>
                    {style.label}
                  </span>
                  <span className="text-[9px] text-slate-400 dark:text-slate-500 font-medium">{style.subtitle}</span>
                </div>
                <div className={`text-[10px] font-medium transition-colors duration-200 ${isActive ? style.activeText + ' opacity-70' : 'text-slate-400 dark:text-slate-500'}`}>
                  {style.description}
                </div>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
};

export default PresetStyles;

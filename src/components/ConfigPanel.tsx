import React, { useState, useCallback } from 'react';
import { PPTConfig, PPTCategory, PPTStyle, PPTTemplate, PPTLanguage } from '../types';
import Section from './ui/Section';
import FieldLabel from './ui/FieldLabel';
import CategorySelector from './CategorySelector';
import PresetStyles from './PresetStyles';
import TemplateSelector from './TemplateSelector';
import LanguageSelector from './LanguageSelector';

interface ConfigPanelProps {
  config: PPTConfig;
  isLoading: boolean;
  onConfigChange: <K extends keyof PPTConfig>(key: K, value: PPTConfig[K]) => void;
  onSubmit: () => void;
}

export default function ConfigPanel({ config, isLoading, onConfigChange, onSubmit }: ConfigPanelProps) {
  const [isFiring, setIsFiring] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  const handleClick = useCallback(() => {
    if (isLoading) return;
    setIsFiring(true);
    setTimeout(() => setIsFiring(false), 600);
    onSubmit();
  }, [isLoading, onSubmit]);

  return (
    <aside className="lg:w-[440px] xl:w-[480px] flex-shrink-0 lg:border-r border-slate-200/60 dark:border-slate-700/40 bg-white/50 dark:bg-slate-900/50 transition-colors duration-300 flex flex-col lg:overflow-hidden">
      {/* ─── Scrollable config area ─── */}
      <form onSubmit={handleFormSubmit} className="flex flex-col flex-1 lg:min-h-0">
        <div className="flex-1 lg:overflow-y-auto panel-scroll p-5 space-y-6">

          {/* Section 1: Source Artifact */}
          <Section number="01" title="内容原型" subtitle="Source Artifact">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <FieldLabel>NotebookLM 源原型</FieldLabel>
                <CategorySelector
                  currentCategory={config.category}
                  onCategorySelect={(v) => onConfigChange('category', v)}
                />
              </div>
              <div className="space-y-1.5">
                <FieldLabel>项目 / 汇报名称</FieldLabel>
                <input
                  type="text"
                  placeholder="例如：2025 全球数字化转型战略"
                  className="input-field"
                  value={config.context}
                  onChange={(e) => onConfigChange('context', e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <FieldLabel>核心受众</FieldLabel>
                <input
                  type="text"
                  placeholder="例如：集团董事会、投资人"
                  className="input-field"
                  value={config.audience}
                  onChange={(e) => onConfigChange('audience', e.target.value)}
                />
              </div>
            </div>
          </Section>

          {/* Section 2: Style & Template */}
          <Section number="02" title="叙事与视觉" subtitle="Style & Template">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <FieldLabel>叙事逻辑</FieldLabel>
                <PresetStyles
                  currentStyle={config.style}
                  onStyleSelect={(v) => onConfigChange('style', v)}
                />
              </div>
              <div className="space-y-1.5">
                <FieldLabel>视觉模板</FieldLabel>
                <TemplateSelector
                  currentTemplate={config.template}
                  customUrl={config.customTemplateUrl || ''}
                  onTemplateSelect={(v) => onConfigChange('template', v)}
                  onCustomUrlChange={(v) => onConfigChange('customTemplateUrl', v)}
                />
              </div>
            </div>
          </Section>

          {/* Section 3: Output Config */}
          <Section number="03" title="输出配置" subtitle="Output Config">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <FieldLabel>穿透深度</FieldLabel>
                <div className="relative">
                  <select
                    className="input-field appearance-none cursor-pointer pr-9"
                    value={config.length}
                    onChange={(e) => onConfigChange('length', e.target.value)}
                  >
                    <option value="10页以内">精简高效 (10页以内)</option>
                    <option value="15页左右">专业均衡 (15页左右)</option>
                    <option value="20页以上">全景深度 (20页以上)</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="space-y-1.5">
                <FieldLabel>输出语言</FieldLabel>
                <LanguageSelector
                  currentLanguage={config.language}
                  onLanguageSelect={(v) => onConfigChange('language', v)}
                />
              </div>
            </div>
          </Section>
        </div>

        {/* ─── Sticky bottom button ─── */}
        <div className="flex-shrink-0 px-5 py-4 border-t border-slate-200/60 dark:border-slate-700/40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
          <button
            type="button"
            disabled={isLoading}
            onClick={handleClick}
            className={`generate-btn ${isFiring ? 'is-firing' : ''} group relative w-full py-3.5 rounded-xl font-semibold text-sm text-white transition-all duration-200 cursor-pointer ${
              isLoading
                ? 'bg-slate-300 dark:bg-slate-700 cursor-not-allowed'
                : 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-md shadow-indigo-200/50 dark:shadow-indigo-900/30 hover:shadow-lg hover:shadow-indigo-200/70 dark:hover:shadow-indigo-900/50'
            }`}
          >
            <span className="flex items-center justify-center gap-2.5">
              {isLoading ? (
                <>
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>推演中...</span>
                </>
              ) : (
                <>
                  <svg className="w-4 h-4 transition-transform duration-200 group-hover:rotate-12" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                  </svg>
                  <span>构建 Master Prompt</span>
                  <svg className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </>
              )}
            </span>
          </button>
        </div>
      </form>
    </aside>
  );
}

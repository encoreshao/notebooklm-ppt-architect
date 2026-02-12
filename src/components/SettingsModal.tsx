import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AIProvider, AISettings } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  settings: AISettings;
  onClose: () => void;
  onProviderChange: (provider: AIProvider) => void;
  onApiKeyChange: (key: string) => void;
}

const PROVIDERS = [
  {
    id: AIProvider.Gemini,
    name: 'Gemini',
    desc: 'Google DeepMind',
    color: 'from-blue-500 to-cyan-400',
    activeBg: 'bg-blue-50 dark:bg-blue-950/40',
    activeBorder: 'border-blue-200 dark:border-blue-800',
    activeText: 'text-blue-700 dark:text-blue-300',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" fill="url(#gemini-grad)" />
        <path d="M12 6l1.5 3.5L17 11l-3.5 1.5L12 16l-1.5-3.5L7 11l3.5-1.5L12 6z" fill="white" />
        <defs>
          <linearGradient id="gemini-grad" x1="2" y1="2" x2="22" y2="22">
            <stop stopColor="#4285F4" /><stop offset="1" stopColor="#34A853" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    id: AIProvider.OpenAI,
    name: 'OpenAI',
    desc: 'GPT-4o',
    color: 'from-emerald-500 to-teal-400',
    activeBg: 'bg-emerald-50 dark:bg-emerald-950/40',
    activeBorder: 'border-emerald-200 dark:border-emerald-800',
    activeText: 'text-emerald-700 dark:text-emerald-300',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z" />
      </svg>
    ),
  },
  {
    id: AIProvider.Claude,
    name: 'Claude',
    desc: 'Anthropic',
    color: 'from-orange-400 to-amber-500',
    activeBg: 'bg-orange-50 dark:bg-orange-950/40',
    activeBorder: 'border-orange-200 dark:border-orange-800',
    activeText: 'text-orange-700 dark:text-orange-300',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16.1 2H7.9C4.6 2 2 4.6 2 7.9v8.2C2 19.4 4.6 22 7.9 22h8.2c3.3 0 5.9-2.6 5.9-5.9V7.9C22 4.6 19.4 2 16.1 2zm.5 13.8c0 .3-.1.5-.3.7-.2.2-.4.3-.7.3H8.4c-.3 0-.5-.1-.7-.3-.2-.2-.3-.4-.3-.7V8.2c0-.3.1-.5.3-.7.2-.2.4-.3.7-.3h7.2c.3 0 .5.1.7.3.2.2.3.4.3.7v7.6z" />
      </svg>
    ),
  },
];

export default function SettingsModal({ isOpen, settings, onClose, onProviderChange, onApiKeyChange }: SettingsModalProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => setVisible(true));
    } else {
      setVisible(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const currentProvider = PROVIDERS.find(p => p.id === settings.provider) || PROVIDERS[0];

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  return createPortal(
    <div
      className={`settings-overlay ${visible ? 'settings-overlay-visible' : ''}`}
      onClick={handleBackdropClick}
    >
      <div className={`settings-panel ${visible ? 'settings-panel-visible' : ''}`}>
        {/* Header */}
        <div className="flex items-center justify-between p-5 pb-0">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">设置</h2>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium uppercase tracking-wider mt-0.5">AI Provider & Configuration</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Provider Selection */}
        <div className="p-5 space-y-4">
          <label className="block text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-[0.1em]">
            AI 引擎
          </label>
          <div className="grid grid-cols-3 gap-2">
            {PROVIDERS.map(p => {
              const isActive = settings.provider === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => onProviderChange(p.id)}
                  className={`group relative flex flex-col items-center gap-2 p-3.5 rounded-xl border-2 transition-all duration-200 cursor-pointer overflow-hidden ${
                    isActive
                      ? `${p.activeBorder} ${p.activeBg}`
                      : 'border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800/50 hover:border-slate-200 dark:hover:border-slate-600 hover:bg-slate-50/50 dark:hover:bg-slate-700/50'
                  }`}
                >
                  {/* Top accent */}
                  <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${p.color} transition-opacity ${isActive ? 'opacity-100' : 'opacity-0'}`} />
                  <div className={`transition-colors ${isActive ? p.activeText : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300'}`}>
                    {p.icon}
                  </div>
                  <div className="text-center">
                    <div className={`text-xs font-bold transition-colors ${isActive ? p.activeText : 'text-slate-700 dark:text-slate-300'}`}>
                      {p.name}
                    </div>
                    <div className="text-[9px] text-slate-400 dark:text-slate-500 font-medium">{p.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* API Key */}
          <div className="space-y-2 pt-2">
            <label className="block text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-[0.1em]">
              {currentProvider.name} API Key
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
                </svg>
              </div>
              <input
                type="password"
                placeholder={`sk-... 或 AIza...`}
                className="input-field pl-10 font-mono text-xs"
                value={settings.apiKey}
                onChange={(e) => onApiKeyChange(e.target.value)}
              />
            </div>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-relaxed">
              密钥仅保存在本地浏览器中，不会上传到任何服务器。
            </p>
          </div>

          {/* Status indicator */}
          <div className={`flex items-center gap-2.5 p-3 rounded-lg border ${
            settings.apiKey
              ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-100 dark:border-emerald-800/50'
              : 'bg-amber-50 dark:bg-amber-950/30 border-amber-100 dark:border-amber-800/50'
          }`}>
            <div className={`w-2 h-2 rounded-full ${settings.apiKey ? 'bg-emerald-500' : 'bg-amber-400 animate-pulse'}`} />
            <span className={`text-[11px] font-semibold ${settings.apiKey ? 'text-emerald-700 dark:text-emerald-300' : 'text-amber-700 dark:text-amber-300'}`}>
              {settings.apiKey ? `${currentProvider.name} 已配置` : '请输入 API Key 以启用'}
            </span>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

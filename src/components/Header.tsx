import React from 'react';
import { AIProvider } from '../types';

interface HeaderProps {
  currentProvider: AIProvider;
  hasApiKey: boolean;
  onSettingsClick: () => void;
}

const PROVIDER_LABELS: Record<AIProvider, { label: string; color: string }> = {
  [AIProvider.Gemini]: { label: 'Gemini', color: 'text-blue-600' },
  [AIProvider.OpenAI]: { label: 'OpenAI', color: 'text-emerald-600' },
  [AIProvider.Claude]: { label: 'Claude', color: 'text-orange-600' },
};

const Header: React.FC<HeaderProps> = ({ currentProvider, hasApiKey, onSettingsClick }) => {
  const providerInfo = PROVIDER_LABELS[currentProvider];

  return (
    <header className="header-bar sticky top-0 z-50 h-14 flex items-center justify-between px-5 lg:px-6">
      {/* Left: Logo */}
      <div className="flex items-center gap-3">
        <div className="header-logo w-8 h-8 rounded-xl flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
          </svg>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="font-bold text-[15px] text-slate-900 tracking-tight">PPT Architect</span>
          <span className="header-divider hidden sm:block" />
          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider hidden sm:inline">Prompt Engine</span>
        </div>
      </div>

      {/* Right: Provider badge + Settings */}
      <div className="flex items-center gap-3">
        {/* Provider chip */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-100">
          <div className={`w-1.5 h-1.5 rounded-full ${hasApiKey ? 'bg-emerald-500' : 'bg-amber-400 animate-pulse'}`} />
          <span className={`text-[10px] font-bold uppercase tracking-wider ${providerInfo.color}`}>
            {providerInfo.label}
          </span>
        </div>

        {/* Settings button */}
        <button
          onClick={onSettingsClick}
          className="header-settings-btn w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 cursor-pointer"
          aria-label="Settings"
        >
          <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 010 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 010-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;

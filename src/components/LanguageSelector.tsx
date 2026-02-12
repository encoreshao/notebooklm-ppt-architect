
import React from 'react';
import { PPTLanguage } from '../types';

interface LanguageSelectorProps {
  currentLanguage: PPTLanguage;
  onLanguageSelect: (lang: PPTLanguage) => void;
}

const languages = [
  { id: PPTLanguage.ChineseSimplified, label: '简中' },
  { id: PPTLanguage.ChineseTraditional, label: '繁中' },
  { id: PPTLanguage.English, label: 'EN' },
  { id: PPTLanguage.Japanese, label: '日本語' },
  { id: PPTLanguage.Korean, label: '한국어' },
  { id: PPTLanguage.French, label: 'FR' },
  { id: PPTLanguage.Spanish, label: 'ES' },
  { id: PPTLanguage.German, label: 'DE' },
];

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ currentLanguage, onLanguageSelect }) => {
  return (
    <div className="flex flex-wrap gap-1.5">
      {languages.map((lang) => {
        const isActive = currentLanguage === lang.id;
        return (
          <button
            key={lang.id}
            type="button"
            onClick={() => onLanguageSelect(lang.id)}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-semibold transition-all duration-200 ease-out cursor-pointer ${
              isActive
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50/60 dark:hover:bg-indigo-950/40'
            }`}
          >
            {lang.label}
          </button>
        );
      })}
    </div>
  );
};

export default LanguageSelector;

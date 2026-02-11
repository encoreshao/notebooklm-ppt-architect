import { useState, useCallback, useEffect } from 'react';
import { AIProvider, AISettings } from '../types';

const STORAGE_KEY = 'ppt-architect-settings';

const DEFAULT_SETTINGS: AISettings = {
  provider: AIProvider.Gemini,
  apiKey: '',
};

function loadSettings(): AISettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw);
    return {
      provider: parsed.provider || DEFAULT_SETTINGS.provider,
      apiKey: parsed.apiKey || '',
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function saveSettings(settings: AISettings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}

export function useSettings() {
  const [settings, setSettings] = useState<AISettings>(loadSettings);

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  const updateProvider = useCallback((provider: AIProvider) => {
    setSettings(prev => ({ ...prev, provider }));
  }, []);

  const updateApiKey = useCallback((apiKey: string) => {
    setSettings(prev => ({ ...prev, apiKey }));
  }, []);

  return { settings, updateProvider, updateApiKey };
}

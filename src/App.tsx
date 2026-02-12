import React, { useState, useRef, useCallback } from 'react';
import { PPTConfig, PPTStyle, PPTTemplate, PPTCategory, PPTLanguage, ArchitectResponse } from './types';
import { generateMasterPrompt } from './services/aiService';
import { useToast } from './hooks/useToast';
import { useSettings } from './hooks/useSettings';
import { useTheme } from './hooks/useTheme';
import Header from './components/Header';
import ConfigPanel from './components/ConfigPanel';
import ResultPanel from './components/ResultPanel';
import SettingsModal from './components/SettingsModal';
import ToastContainer from './components/ui/Toast';

const DEFAULT_CONFIG: PPTConfig = {
  context: '',
  audience: '',
  style: PPTStyle.McKinsey,
  template: PPTTemplate.SimpleLight,
  customTemplateUrl: '',
  category: PPTCategory.SlideDeck,
  length: '15页左右',
  language: PPTLanguage.ChineseSimplified,
};

const App: React.FC = () => {
  const [config, setConfig] = useState<PPTConfig>(DEFAULT_CONFIG);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ArchitectResponse | null>(null);
  const [copied, setCopied] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  const toast = useToast();
  const { settings, updateProvider, updateApiKey } = useSettings();
  const { resolved: theme, toggleTheme } = useTheme();

  /* ─── Config field updater ─── */
  const handleConfigChange = useCallback(<K extends keyof PPTConfig>(key: K, value: PPTConfig[K]) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  }, []);

  /* ─── Submit generation ─── */
  const handleSubmit = useCallback(async () => {
    if (!settings.apiKey) {
      toast.error('请先在设置中配置 API Key。');
      setSettingsOpen(true);
      return;
    }
    if (!config.context || !config.audience) {
      toast.error('请完整描述汇报场景与核心受众画像。');
      return;
    }

    setIsLoading(true);
    setResult(null);
    setCopied(false);

    try {
      const response = await generateMasterPrompt(config, settings);
      setResult(response);
      toast.success('Master Prompt 已生成');
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : '推演引擎响应异常。');
    } finally {
      setIsLoading(false);
    }
  }, [config, settings, toast]);

  /* ─── Copy to clipboard ─── */
  const handleCopy = useCallback(() => {
    if (!result) return;
    navigator.clipboard.writeText(result.masterPrompt);
    setCopied(true);
    toast.success('已复制到剪贴板');
    setTimeout(() => setCopied(false), 2000);
  }, [result, toast]);

  return (
    <div className="min-h-screen lg:h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#0B1120] transition-colors duration-300">
      <Header
        currentProvider={settings.provider}
        hasApiKey={!!settings.apiKey}
        theme={theme}
        onThemeToggle={toggleTheme}
        onSettingsClick={() => setSettingsOpen(true)}
      />
      <ToastContainer toasts={toast.toasts} onDismiss={toast.removeToast} />

      <div className="flex-1 flex flex-col lg:flex-row lg:overflow-hidden">
        <ConfigPanel
          config={config}
          isLoading={isLoading}
          onConfigChange={handleConfigChange}
          onSubmit={handleSubmit}
        />
        <ResultPanel
          result={result}
          config={config}
          isLoading={isLoading}
          copied={copied}
          onCopy={handleCopy}
          resultRef={resultRef}
        />
      </div>

      <SettingsModal
        isOpen={settingsOpen}
        settings={settings}
        onClose={() => setSettingsOpen(false)}
        onProviderChange={updateProvider}
        onApiKeyChange={updateApiKey}
      />
    </div>
  );
};

export default App;

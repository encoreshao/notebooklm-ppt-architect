
/* ─── AI Provider ─── */
export enum AIProvider {
  Gemini = 'Gemini',
  OpenAI = 'OpenAI',
  Claude = 'Claude',
}

export interface AISettings {
  provider: AIProvider;
  apiKey: string;
}

/* ─── PPT Config ─── */
export enum PPTStyle {
  McKinsey = 'McKinsey (金字塔思维)',
  Goldman = 'Goldman Sachs (数据决策)',
  Jobs = 'Steve Jobs (故事叙事)',
  Consultant = 'Consultant (方案驱动)'
}

export enum PPTTemplate {
  SimpleLight = 'Simple Light (极简明快)',
  Focus = 'Focus (商务焦点)',
  Streamline = 'Streamline (流线型)',
  Geometric = 'Geometric (几何现代)',
  Impact = 'Impact (强力冲击)',
  Swiss = 'Swiss (瑞式排版)',
  ModernWriter = 'Modern Writer (现代文案)',
  Material = 'Material Design (谷歌拟物)',
  Custom = 'Custom (自定义模板链接)'
}

export enum PPTCategory {
  AudioOverview = 'Audio Overview (播客对话)',
  VideoOverview = 'Video Overview (视频脚本)',
  SlideDeck = 'Slide Deck (结构化大纲)',
  BriefingDoc = 'Briefing Doc (高管决策书)',
  StudyGuide = 'Study Guide (知识内化)',
  Quiz = 'Quiz (交互评估)',
  Infographic = 'Infographic (高信息密度图表)',
  TableOfContents = 'Table of Contents (逻辑脉络)'
}

export enum PPTLanguage {
  ChineseSimplified = '简体中文',
  ChineseTraditional = '繁體中文',
  English = 'English',
  Japanese = '日本語',
  Korean = '한국어',
  French = 'Français',
  Spanish = 'Español',
  German = 'Deutsch'
}

export interface PPTConfig {
  context: string;
  audience: string;
  style: PPTStyle;
  template: PPTTemplate;
  customTemplateUrl?: string;
  category: PPTCategory;
  length: string;
  language: PPTLanguage;
}

export interface ArchitectResponse {
  architectureReasoning: string;
  masterPrompt: string;
}

import { AIProvider, AISettings, PPTConfig, ArchitectResponse, PPTTemplate } from '../types';

/* ═══════════════════════════════════════════════════════════════
   Unified AI Service
   - Each provider gets a tailored system prompt & user prompt
   - All providers return the same ArchitectResponse shape
   ═══════════════════════════════════════════════════════════════ */

export async function generateMasterPrompt(
  config: PPTConfig,
  aiSettings: AISettings
): Promise<ArchitectResponse> {
  if (!aiSettings.apiKey) {
    throw new Error('请先在设置中配置 API Key。');
  }

  switch (aiSettings.provider) {
    case AIProvider.Gemini:
      return callGemini(config, aiSettings.apiKey);
    case AIProvider.OpenAI:
      return callOpenAI(config, aiSettings.apiKey);
    case AIProvider.Claude:
      return callClaude(config, aiSettings.apiKey);
    default:
      throw new Error(`不支持的 AI 引擎: ${aiSettings.provider}`);
  }
}

/* ─── Shared prompt building blocks ─── */

function getTemplateInfo(config: PPTConfig): string {
  return config.template === PPTTemplate.Custom
    ? `自定义模板链接: ${config.customTemplateUrl}`
    : `视觉规范参考: ${config.template}`;
}

function buildSystemPrompt(config: PPTConfig): string {
  const templateInfo = getTemplateInfo(config);
  return `你是一个世界顶级的 PPT 架构师与 NotebookLM 提示词工程专家。

【核心任务】
用户正在使用 NotebookLM 生成名为 [${config.category}] 的原生原型。你的任务是编写一段"Master Prompt"，引导 NotebookLM 提取出具有高度专业叙事逻辑的内容，并将其转化为极致的幻灯片架构。

【特定原型逻辑适配】
- 如果原型是 Audio/Video Overview：生成的 PPT 必须强调"叙事弧线 (Narrative Arc)"，每一页都是故事的节点。
- 如果原型是 Infographic：生成的 PPT 每一页都必须包含 [视觉隐喻建议]、[核心数据支撑] 和 [高信息密度排版逻辑]，侧重于将复杂概念可视化。
- 如果原型是 Quiz/Study Guide：侧重于逻辑层级的拆解和互动性引导。

【语言要求】
- **极其重要**：最终生成的 [masterPrompt] 必须全部使用 [${config.language}] 编写。
- 架构思路简述 [architectureReasoning] 应当使用与用户输入相同的语言以便沟通。

【视觉与风格约束】
- 风格对齐：严格执行 [${config.style}] 的表达范式。
- 模板适配：深度对齐 [${templateInfo}] 的空间布局和美学习惯。

【Master Prompt 结构要求】
1. 角色定义：要求 NotebookLM 扮演对应领域的"首席知识官"或"叙事大师"。
2. 结构约束：Cover, Executive Summary, Modular Body Slides, Strategy/Next Steps。
3. 单页内容规范：[标题]、[关键结论/金句]、[视觉布局与排版逻辑]（需结合所选模板特点）、[高含金量演讲备注]。
4. 质量准则：禁止简单摘要，必须基于 Sources 进行深度逻辑推导。`;
}

function buildUserPrompt(config: PPTConfig): string {
  const templateInfo = getTemplateInfo(config);
  return `根据以下配置，推演一段完美的 NotebookLM 指令集：

- 目标原型：${config.category}
- 汇报场景：${config.context}
- 核心受众：${config.audience}
- 叙事逻辑：${config.style}
- 视觉环境：${templateInfo}
- 篇幅深度：${config.length}
- **输出语言：${config.language}**

请输出 JSON 格式，包含 architectureReasoning (架构思路) 和 masterPrompt (最终指令代码)。`;
}

function parseResponse(raw: string): ArchitectResponse {
  try {
    // Try direct parse first
    const parsed = JSON.parse(raw);
    return {
      architectureReasoning: parsed.architectureReasoning || '推演失败',
      masterPrompt: parsed.masterPrompt || '生成失败',
    };
  } catch {
    // Try extracting JSON from markdown code block
    const match = raw.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (match) {
      try {
        const parsed = JSON.parse(match[1].trim());
        return {
          architectureReasoning: parsed.architectureReasoning || '推演失败',
          masterPrompt: parsed.masterPrompt || '生成失败',
        };
      } catch { /* fall through */ }
    }
    // Try finding JSON object in the response
    const jsonMatch = raw.match(/\{[\s\S]*"architectureReasoning"[\s\S]*"masterPrompt"[\s\S]*\}/);
    if (jsonMatch) {
      try {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          architectureReasoning: parsed.architectureReasoning || '推演失败',
          masterPrompt: parsed.masterPrompt || '生成失败',
        };
      } catch { /* fall through */ }
    }
    throw new Error('无法解析 AI 返回结果。');
  }
}

/* ═══════════════════════════════════════════════════════════════
   Provider: Gemini (via @google/genai SDK)
   ═══════════════════════════════════════════════════════════════ */
async function callGemini(config: PPTConfig, apiKey: string): Promise<ArchitectResponse> {
  try {
    const { GoogleGenAI, Type } = await import('@google/genai');
    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-preview-05-20',
      contents: buildUserPrompt(config),
      config: {
        systemInstruction: buildSystemPrompt(config),
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            architectureReasoning: {
              type: Type.STRING,
              description: 'Explain the logical bridge between the NotebookLM artifact and the professional slide structure.',
            },
            masterPrompt: {
              type: Type.STRING,
              description: 'The complete markdown code block containing the prompt for NotebookLM in the requested language.',
            },
          },
          required: ['architectureReasoning', 'masterPrompt'],
        },
      },
    });

    return parseResponse(response.text || '{}');
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    throw new Error(error?.message?.includes('API key')
      ? 'Gemini API Key 无效，请检查设置。'
      : '与 Gemini 引擎连接超时，请重试。');
  }
}

/* ═══════════════════════════════════════════════════════════════
   Provider: OpenAI (via REST API - no SDK needed)
   ═══════════════════════════════════════════════════════════════ */
async function callOpenAI(config: PPTConfig, apiKey: string): Promise<ArchitectResponse> {
  const systemPrompt = buildSystemPrompt(config) + `

【输出格式 - 极其重要】
你必须只输出一个合法的 JSON 对象，不要包含任何 markdown 或其他文本。JSON 结构如下：
{
  "architectureReasoning": "...",
  "masterPrompt": "..."
}`;

  try {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: buildUserPrompt(config) },
        ],
        temperature: 0.7,
        max_tokens: 8192,
      }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err?.error?.message || `HTTP ${res.status}`);
    }

    const data = await res.json();
    const content = data.choices?.[0]?.message?.content || '{}';
    return parseResponse(content);
  } catch (error: any) {
    console.error('OpenAI API Error:', error);
    throw new Error(error?.message?.includes('Incorrect API key')
      ? 'OpenAI API Key 无效，请检查设置。'
      : `OpenAI 引擎错误: ${error?.message || '连接超时，请重试。'}`);
  }
}

/* ═══════════════════════════════════════════════════════════════
   Provider: Claude (via Anthropic REST API)
   ═══════════════════════════════════════════════════════════════ */
async function callClaude(config: PPTConfig, apiKey: string): Promise<ArchitectResponse> {
  const systemPrompt = buildSystemPrompt(config) + `

【输出格式 - 极其重要】
你必须只输出一个合法的 JSON 对象，不要包含任何 markdown 代码块或其他文本。JSON 结构如下：
{
  "architectureReasoning": "...",
  "masterPrompt": "..."
}

请直接输出 JSON，不要用 \`\`\`json 包裹。`;

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 8192,
        system: systemPrompt,
        messages: [
          { role: 'user', content: buildUserPrompt(config) },
        ],
      }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err?.error?.message || `HTTP ${res.status}`);
    }

    const data = await res.json();
    const content = data.content?.[0]?.text || '{}';
    return parseResponse(content);
  } catch (error: any) {
    console.error('Claude API Error:', error);
    throw new Error(error?.message?.includes('invalid x-api-key')
      ? 'Claude API Key 无效，请检查设置。'
      : `Claude 引擎错误: ${error?.message || '连接超时，请重试。'}`);
  }
}

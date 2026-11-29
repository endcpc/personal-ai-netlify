// /api/chat 的伺服器端掛勾：Netlify Function（src/app.js）與 Edge Function（netlify/edge-functions/chat.js）共用，
// 確保兩條路徑的供應商解析、技能／記憶注入、工具、Agent 權限、工具規則與模型能力完全一致。
import { replySaver } from './chat.js'
import { saveServerMessages } from './repo/conversations.js'
import { resolveChatProvider } from './repo/providers.js'
import { getSettings } from './repo/entities.js'
import { chatContextLoader } from './repo/context.js'
import { resolveWebSearch } from './web_search_config.js'
import { resolveMcpTools } from './mcp.js'
import { resolveAllTools } from './doc_tools.js'
import { AGENTS_SETTING, ACTIVE_AGENT_SETTING, findAgent } from './agents.js'
import { cleanToolPolicy, TOOL_POLICY_SETTING } from './tool_policy.js'
import { MODEL_CAPS_SETTING, capKey, cleanCapsMap, effectiveCaps } from './model_caps.js'

/**
 * 聊天設定：一次讀取 settings，回傳 {agent, toolPolicy, caps}。
 *   agent：body.agent_id → settings.active_agent → 通用助理（權限一律來自設定，不信任前端）
 *   caps：provider_id + model 的能力（保存值覆蓋名稱推測）
 */
export async function chatConfig(db, body, env, provider) {
  const settings = db ? await getSettings(db) : {}
  const wanted = typeof body.agent_id === 'string' && body.agent_id ? body.agent_id.slice(0, 40)
    : (typeof settings[ACTIVE_AGENT_SETTING] === 'string' ? settings[ACTIVE_AGENT_SETTING] : '')
  const agent = findAgent(settings[AGENTS_SETTING], wanted, body.locale) || findAgent(settings[AGENTS_SETTING], 'none', body.locale)
  const toolPolicy = cleanToolPolicy(settings[TOOL_POLICY_SETTING])
  const pid = provider && provider.providerId
  const model = provider && provider.model
  const map = cleanCapsMap(settings[MODEL_CAPS_SETTING])
  const caps = effectiveCaps(pid ? map[capKey(pid, model)] : null, model)
  return { agent, toolPolicy, caps }
}

export function chatHooks(db, { waitUntil } = {}) {
  return {
    resolveProvider: (body, e) => resolveChatProvider(db, body, e),
    loadContext: db ? chatContextLoader(db) : undefined,
    resolveSearch: db ? (e) => resolveWebSearch(db, e) : undefined,
    resolveTools: db ? async (e) => {
      try { return await resolveAllTools(db, resolveMcpTools, undefined, e) } catch (err) { console.error('tools resolve failed', err && err.message); return [] }
    } : undefined,
    resolveChatConfig: (body, e, provider) => chatConfig(db, body, e, provider),
    saveReply: db ? replySaver((input) => saveServerMessages(db, input)) : undefined,
    waitUntil,
  }
}

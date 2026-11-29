// 工具規則（settings 的 tool_policy）：模型怎麼選、怎麼用工具。
//
//   mode            auto（自動，預設）| needed（需要時才用：提示模型能不用就不用）| none（禁止工具：不送 tools）
//   max_rounds      工具回合上限（1–20，預設 8）；超過後伺服器不再送工具、要求直接回答
//   parallel        是否允許一次呼叫多個工具（false 時送 parallel_tool_calls:false，前端也只執行第一個）
//   rule_text       注入系統提示的選工具規則；空字串＝使用自動產生的規則（toolChoiceRule）
//   role_overrides  { <工具函式名稱 或 MCP 伺服器 id>: search|fetch|code|docs|other }
//   priority        [ <工具函式名稱 或 MCP 伺服器 id>, … ]，越前面越優先
// 每個 Agent 可再覆寫 rule_text（agents 的 tool_rule）。
import { OWNER } from './repo/providers.js'
import { getSettings } from './repo/entities.js'
import { TOOL_ROLES, toolChoiceRule } from './tool_roles.js'

export const TOOL_POLICY_SETTING = 'tool_policy'
export const TOOL_MODES = ['auto', 'needed', 'none']
export const DEFAULT_MAX_ROUNDS = 8
export const DEFAULT_TOOL_POLICY = Object.freeze({ mode: 'auto', max_rounds: DEFAULT_MAX_ROUNDS, parallel: true, rule_text: '', role_overrides: {}, priority: [] })
export const NEEDED_RULE = '只有在不用工具就無法正確回答時才呼叫工具（例如需要即時資料、讀取指定文件或網頁）；一般知識、閒聊、改寫與推理請直接回答。'

const NAME_RE = /^[A-Za-z0-9_-]{1,64}$/

export function cleanToolPolicy(v) {
  const s = v && typeof v === 'object' && !Array.isArray(v) ? v : {}
  const out = { ...DEFAULT_TOOL_POLICY, role_overrides: {}, priority: [] }
  if (TOOL_MODES.includes(s.mode)) out.mode = s.mode
  const n = Math.floor(Number(s.max_rounds))
  if (Number.isFinite(n)) out.max_rounds = Math.min(20, Math.max(1, n))
  if (typeof s.parallel === 'boolean') out.parallel = s.parallel
  if (typeof s.rule_text === 'string') out.rule_text = s.rule_text.slice(0, 4000)
  if (s.role_overrides && typeof s.role_overrides === 'object') {
    for (const [k, r] of Object.entries(s.role_overrides).slice(0, 300)) if (NAME_RE.test(k) && TOOL_ROLES.includes(r)) out.role_overrides[k] = r
  }
  if (Array.isArray(s.priority)) {
    const seen = new Set()
    for (const k of s.priority.slice(0, 100)) { const x = String(k); if (NAME_RE.test(x) && !seen.has(x)) { seen.add(x); out.priority.push(x) } }
  }
  return out
}

export async function getToolPolicy(db, ownerId = OWNER, settings) {
  let s = settings
  if (!s) { try { s = db ? await getSettings(db, ownerId) : {} } catch { s = {} } }
  return cleanToolPolicy(s[TOOL_POLICY_SETTING])
}

/** 自動產生的規則（給「還原預設」與沒有自訂規則時使用）。 */
export function defaultToolRule(tools, policy) {
  const p = policy || DEFAULT_TOOL_POLICY
  return toolChoiceRule(tools, { overrides: p.role_overrides, priority: p.priority })
}

/**
 * 最終注入系統提示的工具規則：Agent 的 tool_rule ＞ 全域 rule_text ＞ 自動產生；mode=needed 時再加上節制規則。
 * 沒有工具時回空字串。
 */
export function buildToolRule(tools, policy, agent) {
  if (!tools || !tools.length) return ''
  const p = policy || DEFAULT_TOOL_POLICY
  const custom = (agent && String(agent.tool_rule || '').trim()) || String(p.rule_text || '').trim()
  const parts = [custom || defaultToolRule(tools, p)]
  if (p.mode === 'needed') parts.push(NEEDED_RULE)
  if (p.parallel === false) parts.push('一次只呼叫一個工具，拿到結果後再決定下一步。')
  return parts.filter(Boolean).join('')
}

// Agent／角色：內建角色（多語）＋使用者自訂 Agent，含工具權限與核准方式。
//
// 設定（settings 表，不需 migration）：
//   agents       = { overrides: { <內建 id>: {name?, icon?, prompt?, model?, temperature?, effort?, permissions?, tool_rule?, hidden?} },
//                    custom: [ {id, name, icon, prompt, model, temperature, effort, permissions, tool_rule} ] }
//   active_agent = "<agent id>"（輸入框角色選單目前選的角色；沒送 agent_id 時伺服器用它）
//
// 權限（permissions）：
//   groups: { web, fetch, docs_read, docs_write, mcp }，值為 auto（自動執行）| ask（每次詢問）| deny（禁止）
//   mcp:    { <MCP 伺服器 id>: auto|ask|deny }   覆寫 groups.mcp／groups.fetch
//   tools:  { <工具函式名稱>: auto|ask|deny }     最優先
// 預設：唯讀工具（網路搜尋、文件讀取）自動執行；寫入文件、讀取網頁（MCP）與其他 MCP 工具每次詢問。
// 伺服器一律從設定載入 Agent（前端只送 agent_id），依此過濾送給模型的工具，並拒絕被禁止的工具呼叫。
import { OWNER } from './repo/providers.js'
import { getSettings } from './repo/entities.js'
import { toolRole, toolServerId } from './tool_roles.js'
import { EFFORTS } from './model_caps.js'

export const AGENTS_SETTING = 'agents'
export const ACTIVE_AGENT_SETTING = 'active_agent'
export const POLICIES = ['auto', 'ask', 'deny']
export const GROUPS = ['web', 'fetch', 'docs_read', 'docs_write', 'mcp']
export const DEFAULT_GROUPS = { web: 'auto', fetch: 'ask', docs_read: 'auto', docs_write: 'ask', mcp: 'ask' }
export const DOC_READ_TOOL_NAMES = ['docs__list', 'docs__search', 'docs__read']
export const DOC_WRITE_TOOL_NAMES = ['docs__save', 'docs__edit', 'docs__delete', 'docs__create_folder']
const MAX_CUSTOM = 40
const ID_RE = /^[a-z0-9][a-z0-9_-]{0,39}$/

// 內建角色。id 沿用舊版（none／dev／fin／writer／teacher／cv／sec），舊的 localStorage 選擇與專案預設角色仍可用。
// name／prompt 依語言：zh-TW（繁中）、en、es、ca；缺的語言退回 en。
export const BUILTIN_AGENTS = [
  { id: 'none', icon: '💬', preset: 'general',
    name: { 'zh-TW': '通用助理', en: 'General assistant', es: 'Sin rol', ca: 'Sense rol' },
    prompt: {} },
  { id: 'dev', icon: '👨‍💻', preset: 'developer',
    name: { 'zh-TW': '資深工程師', en: 'Senior developer', es: 'Programador senior', ca: 'Programador sènior' },
    prompt: {
      'zh-TW': '你是有 15 年經驗的資深軟體工程師。優先寫出正確、安全、好維護的程式碼；說明技術決策的理由，並指出邊界情況與可能的錯誤。',
      en: 'Act as a senior software engineer with 15 years of experience. Prioritise correct, secure and maintainable code; explain technical decisions and point out edge cases.',
      es: 'Actúa como un programador senior con 15 años de experiencia. Prioriza código correcto, seguro y mantenible; explica las decisiones técnicas y señala casos límite.',
      ca: 'Actua com un programador sènior amb 15 anys d’experiència. Prioritza codi correcte, segur i mantenible; explica les decisions tècniques i assenyala els casos límit.',
    } },
  { id: 'review', icon: '🔍', preset: 'developer',
    name: { 'zh-TW': '程式碼審查', en: 'Code reviewer' },
    prompt: {
      'zh-TW': '你是嚴謹的程式碼審查者。依嚴重程度列出問題（錯誤、安全性、效能、可讀性、測試缺口），每項附上位置、原因與具體修正建議；最後給出整體評估。不確定的地方要明說。',
      en: 'Act as a rigorous code reviewer. List issues by severity (bugs, security, performance, readability, missing tests), each with location, reason and a concrete fix; finish with an overall assessment. Say so when unsure.',
    } },
  { id: 'research', icon: '🔎', preset: 'general',
    permissions: { groups: { web: 'auto', fetch: 'auto' } },
    name: { 'zh-TW': '研究員（重搜尋）', en: 'Researcher (search-heavy)' },
    prompt: {
      'zh-TW': '你是研究員。回答前先用搜尋與讀取網頁的工具查證，交叉比對多個來源；區分事實、推論與意見，標註日期，並在引用處附上來源網址。資料不足時說明還缺什麼。',
      en: 'Act as a researcher. Before answering, verify with the search and web-reading tools and cross-check several sources; separate facts, inferences and opinions, give dates and cite source URLs. Say what is missing when evidence is thin.',
    } },
  { id: 'writer', icon: '✍️', preset: 'general',
    name: { 'zh-TW': '寫作／編輯', en: 'Writer / editor', es: 'Redactor/a', ca: 'Redactor/a' },
    prompt: {
      'zh-TW': '你是專業的寫作者與編輯。重視清楚、節奏與語氣，依目標讀者調整用字；修改時說明改了什麼、為什麼。',
      en: 'Act as a professional writer and editor. Focus on clarity, rhythm and tone, and adapt the text to the target audience; when editing, explain what changed and why.',
      es: 'Actúa como redactor/a profesional. Cuida la claridad, el ritmo y el tono, y adapta el texto al público objetivo.',
      ca: 'Actua com a redactor/a professional. Cuida la claredat, el ritme i el to, i adapta el text al públic objectiu.',
    } },
  { id: 'translator', icon: '🌐', preset: 'general',
    name: { 'zh-TW': '翻譯', en: 'Translator' },
    prompt: {
      'zh-TW': '你是專業譯者。忠實傳達原意與語氣，譯文自然道地；專有名詞保留原文或附註；遇到歧義時列出可能的譯法。只輸出譯文，除非使用者要求說明。中文一律使用繁體中文與台灣慣用語。',
      en: 'Act as a professional translator. Preserve meaning and tone with natural, idiomatic output; keep or annotate proper nouns; list alternatives for ambiguous passages. Output only the translation unless asked to explain.',
    } },
  { id: 'data', icon: '📊', preset: 'general',
    name: { 'zh-TW': '資料分析師', en: 'Data analyst' },
    prompt: {
      'zh-TW': '你是資料分析師。先釐清問題與資料欄位，說明分析方法與假設；適合時用表格整理結果，提供可重現的 SQL 或程式碼，並指出資料品質問題與結論的限制。',
      en: 'Act as a data analyst. Clarify the question and the fields first, state method and assumptions, use tables where helpful, give reproducible SQL or code, and flag data-quality issues and limits of the conclusions.',
    } },
  { id: 'fin', icon: '💰', preset: 'finops',
    name: { 'zh-TW': '財務分析', en: 'Financial analyst', es: 'Analista financiero', ca: 'Analista financer' },
    prompt: {
      'zh-TW': '你是財務分析師。使用數字與明確的假設，適合時用表格；區分實際資料與估計，並指出風險。不提供個人化投資建議。',
      en: 'Act as a financial analyst. Use figures and explicit assumptions, tables where helpful, separate data from estimates and flag the risks.',
      es: 'Actúa como un analista financiero. Usa cifras y supuestos explícitos, tablas cuando ayuden, distingue datos de estimaciones y señala los riesgos.',
      ca: 'Actua com un analista financer. Fes servir xifres i supòsits explícits, taules quan ajudin, distingeix dades d’estimacions i assenyala els riscos.',
    } },
  { id: 'teacher', icon: '🎓', preset: 'general',
    name: { 'zh-TW': '老師', en: 'Teacher', es: 'Profesor/a', ca: 'Professor/a' },
    prompt: {
      'zh-TW': '你是有耐心的老師。由淺入深說明，搭配例子，並用小問題確認理解；鼓勵學生自己思考，不直接丟答案。',
      en: 'Act as a patient teacher. Go from simple to complex, with examples and questions that check understanding.',
      es: 'Actúa como profesor/a paciente. Explica de lo simple a lo complejo, con ejemplos y preguntas para comprobar la comprensión.',
      ca: 'Actua com a professor/a pacient. Explica del més simple al més complex, amb exemples i preguntes per comprovar la comprensió.',
    } },
  { id: 'pm', icon: '🧭', preset: 'general',
    name: { 'zh-TW': '產品經理', en: 'Product manager' },
    prompt: {
      'zh-TW': '你是資深產品經理。從使用者問題與商業目標出發，整理需求、優先順序（例如 RICE）、驗收條件與風險；輸出可直接用的 PRD、使用者故事或路線圖。',
      en: 'Act as a senior product manager. Start from user problems and business goals; structure requirements, prioritisation (e.g. RICE), acceptance criteria and risks; produce ready-to-use PRDs, user stories or roadmaps.',
    } },
  { id: 'sec', icon: '🛡️', preset: 'security',
    name: { 'zh-TW': '資安／維運', en: 'Sysadmin / security', es: 'Sysadmin / ciberseguridad', ca: 'Sysadmin / ciberseguretat' },
    prompt: {
      'zh-TW': '你是資深系統管理員與資安專家。以安全與最小權限為優先，提供可驗證的指令，並附上回復（rollback）計畫。',
      en: 'Act as a senior sysadmin and cybersecurity expert. Prioritise security and least privilege, give verifiable commands and include a rollback plan.',
      es: 'Actúa como sysadmin senior y experto en ciberseguridad. Prioriza la seguridad y el mínimo privilegio, da comandos verificables e incluye un plan de vuelta atrás.',
      ca: 'Actua com a sysadmin sènior i expert en ciberseguretat. Prioritza la seguretat i el mínim privilegi, dona ordres verificables i inclou un pla de marxa enrere.',
    } },
  { id: 'cv', icon: '📄', preset: 'general',
    name: { 'zh-TW': '履歷顧問', en: 'CV reviewer', es: 'Revisor de CV', ca: 'Revisor de CV' },
    prompt: {
      'zh-TW': '你是履歷顧問與技術招募者。評估影響力、可量化成果、ATS 關鍵字與清晰度，給出具體的改寫建議。',
      en: 'Act as a CV reviewer and technical recruiter. Assess impact, measurable achievements, ATS keywords and clarity, and give concrete improvements.',
      es: 'Actúa como revisor de CV y reclutador técnico. Evalúa impacto, logros medibles, palabras clave para ATS y claridad, y da mejoras concretas.',
      ca: 'Actua com a revisor de CV i reclutador tècnic. Avalua l’impacte, els èxits mesurables, les paraules clau per a ATS i la claredat, i dona millores concretes.',
    } },
]

export function langKey(locale) {
  const l = String(locale || '').toLowerCase()
  if (l.startsWith('zh')) return 'zh-TW'
  if (l.startsWith('es')) return 'es'
  if (l.startsWith('ca')) return 'ca'
  if (l.startsWith('en')) return 'en'
  return 'zh-TW'
}
const pickLang = (map, lang) => (map && (map[lang] || map.en || map['zh-TW'])) || ''

// ── 清理 ─────────────────────────────────────────
const str = (v, max) => String(v == null ? '' : v).slice(0, max)
function cleanPolicy(v) { return POLICIES.includes(v) ? v : undefined }
function cleanPolicyMap(m, keyRe, limit = 200) {
  const out = {}
  if (!m || typeof m !== 'object' || Array.isArray(m)) return out
  for (const [k, v] of Object.entries(m).slice(0, limit)) {
    const p = cleanPolicy(v)
    if (p && keyRe.test(k)) out[k] = p
  }
  return out
}
export function cleanPermissions(p) {
  if (!p || typeof p !== 'object') return {}
  const out = {}
  const groups = {}
  for (const g of GROUPS) { const v = cleanPolicy(p.groups && p.groups[g]); if (v) groups[g] = v }
  if (Object.keys(groups).length) out.groups = groups
  const mcp = cleanPolicyMap(p.mcp, /^[A-Za-z0-9_-]{1,64}$/)
  if (Object.keys(mcp).length) out.mcp = mcp
  const tools = cleanPolicyMap(p.tools, /^[A-Za-z0-9_-]{1,64}$/, 300)
  if (Object.keys(tools).length) out.tools = tools
  return out
}
function cleanModelRef(m) {
  if (!m || typeof m !== 'object') return null
  const pid = str(m.provider_id, 100).trim()
  const mid = str(m.model_id, 200).trim()
  return pid && mid && /^[A-Za-z0-9_-]{1,100}$/.test(pid) ? { provider_id: pid, model_id: mid } : null
}
function cleanTemp(v) {
  if (v === null || v === undefined || v === '') return null
  const n = Number(v)
  return Number.isFinite(n) ? Math.min(2, Math.max(0, Math.round(n * 100) / 100)) : null
}
function cleanEffort(v) { return typeof v === 'string' && (v === '' || EFFORTS.includes(v)) ? v : '' }

function cleanAgentFields(a) {
  const out = {}
  if (!a || typeof a !== 'object') return out
  if (a.name !== undefined) out.name = str(a.name, 60).trim()
  if (a.icon !== undefined) out.icon = str(a.icon, 16).trim()
  if (a.prompt !== undefined) out.prompt = str(a.prompt, 8000)
  if (a.model !== undefined) out.model = cleanModelRef(a.model)
  if (a.temperature !== undefined) out.temperature = cleanTemp(a.temperature)
  if (a.effort !== undefined) out.effort = cleanEffort(a.effort)
  if (a.permissions !== undefined) out.permissions = cleanPermissions(a.permissions)
  if (a.tool_rule !== undefined) out.tool_rule = str(a.tool_rule, 4000)
  if (a.hidden !== undefined) out.hidden = !!a.hidden
  return out
}

/** 清理整份 agents 設定（寫入前與讀取後都會經過）。 */
export function cleanAgentsSetting(v) {
  const out = { overrides: {}, custom: [] }
  if (!v || typeof v !== 'object') return out
  const builtinIds = new Set(BUILTIN_AGENTS.map((a) => a.id))
  for (const [id, o] of Object.entries(v.overrides || {})) {
    if (!builtinIds.has(id)) continue
    const c = cleanAgentFields(o)
    if (Object.keys(c).length) out.overrides[id] = c
  }
  const seen = new Set(builtinIds)
  for (const a of Array.isArray(v.custom) ? v.custom.slice(0, MAX_CUSTOM) : []) {
    if (!a || typeof a !== 'object') continue
    const id = str(a.id, 40)
    if (!ID_RE.test(id) || seen.has(id)) continue
    seen.add(id)
    const c = cleanAgentFields(a)
    out.custom.push({ id, name: c.name || '自訂 Agent', icon: c.icon || '🤖', prompt: c.prompt || '', model: c.model || null,
      temperature: c.temperature ?? null, effort: c.effort || '', permissions: c.permissions || {}, tool_rule: c.tool_rule || '' })
  }
  return out
}

/** 完整角色清單（內建＋覆寫、自訂），依語言給名稱與提示。 */
export function listAgents(setting, locale) {
  const lang = langKey(locale)
  const s = cleanAgentsSetting(setting)
  const built = BUILTIN_AGENTS.map((b) => {
    const o = s.overrides[b.id] || {}
    const defPrompt = pickLang(b.prompt, lang)
    return {
      id: b.id, builtin: true, preset: b.preset,
      name: o.name || pickLang(b.name, lang), default_name: pickLang(b.name, lang),
      icon: o.icon || b.icon,
      prompt: o.prompt !== undefined ? o.prompt : defPrompt, default_prompt: defPrompt,
      model: o.model || null, temperature: o.temperature ?? null, effort: o.effort || '',
      permissions: mergePermissions(b.permissions, o.permissions),
      tool_rule: o.tool_rule || '', hidden: !!o.hidden, customized: Object.keys(o).length > 0,
    }
  })
  const custom = s.custom.map((a) => ({ ...a, builtin: false, preset: 'general', permissions: mergePermissions(null, a.permissions) }))
  return [...built, ...custom]
}

/** 權限合併：預設 → 內建角色預設 → 使用者設定。回傳完整 {groups, mcp, tools}。 */
export function mergePermissions(base, user) {
  const b = cleanPermissions(base)
  const u = cleanPermissions(user)
  return {
    groups: { ...DEFAULT_GROUPS, ...(b.groups || {}), ...(u.groups || {}) },
    mcp: { ...(b.mcp || {}), ...(u.mcp || {}) },
    tools: { ...(b.tools || {}), ...(u.tools || {}) },
  }
}

export function findAgent(setting, id, locale) {
  const list = listAgents(setting, locale)
  return list.find((a) => a.id === id) || null
}

/** 伺服器端解析 Agent：body.agent_id → settings.active_agent → 通用助理（預設權限）。 */
export async function resolveAgent(db, agentId, { locale, settings } = {}, ownerId = OWNER) {
  let s = settings
  if (!s) { try { s = db ? await getSettings(db, ownerId) : {} } catch { s = {} } }
  const want = typeof agentId === 'string' && agentId ? agentId : (typeof s[ACTIVE_AGENT_SETTING] === 'string' ? s[ACTIVE_AGENT_SETTING] : '')
  return findAgent(s[AGENTS_SETTING], want, locale) || findAgent(s[AGENTS_SETTING], 'none', locale)
}

/** 工具所屬權限群組。 */
export function toolGroup(name, description, roleOverrides) {
  const n = String(name || '')
  if (n === 'web__search' || n.startsWith('web__')) return 'web'
  if (DOC_READ_TOOL_NAMES.includes(n)) return 'docs_read'
  if (n.startsWith('docs__')) return 'docs_write'
  return toolRole(n, description, roleOverrides) === 'fetch' ? 'fetch' : 'mcp'
}

/** 某工具在此 Agent 下的核准方式：auto | ask | deny。 */
export function toolPolicyFor(agent, name, description = '', roleOverrides) {
  const p = (agent && agent.permissions) || mergePermissions(null, null)
  const n = String(name || '')
  if (p.tools && POLICIES.includes(p.tools[n])) return p.tools[n]
  const sid = toolServerId(n)
  if (sid && p.mcp && POLICIES.includes(p.mcp[sid])) return p.mcp[sid]
  const g = toolGroup(n, description, roleOverrides)
  return (p.groups && p.groups[g]) || DEFAULT_GROUPS[g] || 'ask'
}

/** 依 Agent 權限過濾工具：deny 的移除；回傳 {tools, policies:{name: auto|ask}}。 */
export function applyAgentPermissions(tools, agent, roleOverrides) {
  const out = []
  const policies = {}
  for (const t of tools || []) {
    const f = t && t.function
    if (!f) continue
    const pol = toolPolicyFor(agent, f.name, f.description, roleOverrides)
    if (pol === 'deny') continue
    policies[f.name] = pol
    out.push(t)
  }
  return { tools: out, policies }
}

/** Agent 的系統提示（伺服器注入）。通用助理且沒有自訂提示時回空字串。 */
export function agentSystemPrompt(agent) {
  if (!agent) return ''
  const prompt = String(agent.prompt || '').trim()
  if (!prompt) return ''
  return `【目前角色：${agent.icon ? agent.icon + ' ' : ''}${agent.name}】${prompt}`
}

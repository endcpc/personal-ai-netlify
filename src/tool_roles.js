// 工具用途分類：讓模型挑「最專用」的工具，而不是拿執行程式碼的沙盒去抓網頁。
//
// 依工具名稱與說明（含 MCP 伺服器名稱）判斷用途：
//   fetch  ＝讀取指定網址／網頁內容（fetch、scrape、crawl、read_url、browse、網頁抓取…）
//   search ＝網路搜尋（web__search 或名稱／說明含 search 且與 web 相關）
//   code   ＝執行程式碼的沙盒（sandbox、exec、run_code、python、shell、terminal、e2b、jupyter…）
//   docs   ＝內建文件工具（docs__*）
// 使用者可在「工具規則」覆寫分類（tool_policy.role_overrides：工具函式名稱或 MCP 伺服器 id → 分類，other＝不分類）
// 並設定優先順序（tool_policy.priority：工具函式名稱或 MCP 伺服器 id 的陣列，越前面越優先）。
// 只用於提示；判斷不到就不分類，不影響工具本身。
const CODE_RE = /(sandbox|沙盒|沙箱|run[_\s-]?code|execute[_\s-]?(code|python|command)|exec(ute)?\b|code[_\s-]?interpreter|python|jupyter|notebook|shell|terminal|bash|e2b|repl|執行程式|執行代碼|執行程式碼)/i
const FETCH_RE = /(fetch|scrap|crawl|read[_\s-]?(url|page|web)|get[_\s-]?(url|page)|browse|markdownify|url[_\s-]?to|網頁抓取|抓取網頁|讀取網頁|擷取網頁|網址內容)/i
const SEARCH_RE = /(web[_\s-]?search|search[_\s-]?(web|engine|internet)|google|bing|duckduckgo|tavily|brave|serp|網路搜尋|搜尋網路)/i

export const TOOL_ROLES = ['search', 'fetch', 'code', 'docs', 'other']

/** MCP 函式名稱 <serverId>__<tool> 的伺服器 id；內建工具（docs__／web__）回空字串。 */
export function toolServerId(name) {
  const n = String(name || '')
  const i = n.indexOf('__')
  if (i <= 0) return ''
  const prefix = n.slice(0, i)
  return prefix === 'docs' || prefix === 'web' ? '' : prefix
}

function overrideRole(name, overrides) {
  if (!overrides || typeof overrides !== 'object') return undefined
  const n = String(name || '')
  if (TOOL_ROLES.includes(overrides[n])) return overrides[n]
  const sid = toolServerId(n)
  if (sid && TOOL_ROLES.includes(overrides[sid])) return overrides[sid]
  return undefined
}

/** 自動判斷的用途（不看覆寫）。 */
export function autoToolRole(name, description = '') {
  const n = String(name || '')
  if (n === 'web__search') return 'search'
  if (n.startsWith('docs__')) return 'docs'
  // 名稱比說明可靠：先看工具原名（MCP 名稱 = 伺服器id__工具名），再看說明
  const tool = n.includes('__') ? n.slice(n.indexOf('__') + 2) : n
  const d = String(description || '')
  if (CODE_RE.test(tool)) return 'code'
  if (FETCH_RE.test(tool)) return 'fetch'
  if (SEARCH_RE.test(tool)) return 'search'
  if (CODE_RE.test(d)) return 'code'
  if (FETCH_RE.test(d)) return 'fetch'
  if (SEARCH_RE.test(d)) return 'search'
  return ''
}

/** 用途：使用者覆寫優先（other → ''），否則自動判斷。 */
export function toolRole(name, description = '', overrides) {
  const o = overrideRole(name, overrides)
  if (o !== undefined) return o === 'other' ? '' : o
  return autoToolRole(name, description)
}

const TAG = { fetch: '【用途：讀取網頁】', search: '【用途：網路搜尋】', code: '【用途：執行程式碼，不要用來抓網頁或搜尋】' }
const ALL_TAGS = Object.values(TAG)

/** 在工具說明前加上用途標記（不改 name 與 parameters）。 */
export function tagToolDescriptions(tools, { overrides } = {}) {
  return (tools || []).map((t) => {
    const f = t && t.function
    if (!f) return t
    const desc = String(f.description || '')
    const plain = ALL_TAGS.reduce((d, tag) => (d.startsWith(tag) ? d.slice(tag.length) : d), desc)
    const role = toolRole(f.name, plain, overrides)
    if (!TAG[role]) return plain === desc ? t : { ...t, function: { ...f, description: plain } }
    if (desc.startsWith(TAG[role])) return t
    return { ...t, function: { ...f, description: (TAG[role] + plain).slice(0, 1100) } }
  })
}

/** 依優先順序排序（priority 內的工具／伺服器在前，順序依 priority；其餘維持原順序）。 */
export function sortByPriority(names, priority) {
  const list = Array.isArray(priority) ? priority.map(String) : []
  if (!list.length) return names.slice()
  const rank = (n) => {
    let i = list.indexOf(n)
    if (i < 0) { const sid = toolServerId(n); if (sid) i = list.indexOf(sid) }
    return i < 0 ? Infinity : i
  }
  return names.map((n, i) => ({ n, i, r: rank(n) })).sort((a, b) => (a.r - b.r) || (a.i - b.i)).map((x) => x.n)
}

/** 依目前工具組合產生選工具規則（只列出存在的工具）。opts：{overrides, priority} */
export function toolChoiceRule(tools, { overrides, priority } = {}) {
  const by = { fetch: [], search: [], code: [] }
  for (const t of tools || []) {
    const f = t && t.function
    if (!f) continue
    const r = toolRole(f.name, f.description, overrides)
    if (by[r]) by[r].push(f.name)
  }
  for (const k of Object.keys(by)) by[k] = sortByPriority(by[k], priority)
  const list = (a) => a.slice(0, 6).join('、')
  const first = (a) => (a.length > 1 && Array.isArray(priority) && priority.length ? `（優先用 ${a[0]}）` : '')
  const rules = ['選工具時用最直接、最專用的那一個，能一次完成就不要繞路。']
  if (by.fetch.length) rules.push(`使用者給了網址、或要讀某個網頁的內容時，用 ${list(by.fetch)} 讀取${first(by.fetch)}。`)
  if (by.search.length) rules.push(`需要找資料但沒有網址時，先用 ${list(by.search)} 搜尋${first(by.search)}${by.fetch.length ? '，需要細讀某個結果再用讀取網頁的工具' : ''}。`)
  if (by.code.length) {
    rules.push(`${list(by.code)} 是執行程式碼的沙盒，只在需要執行程式、計算或處理資料時使用` +
      (by.fetch.length || by.search.length ? '；不要用它抓網頁或搜尋。' : '。'))
  }
  return rules.length > 1 ? rules.join('') : ''
}

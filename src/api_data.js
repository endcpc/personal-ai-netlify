// 伺服器為主的資料 API（取代 localStorage + D1 同步）。所有路由都需登入。
//
//   GET    /api/settings                PUT /api/settings          {key: value | null}
//   GET    /api/profile                 PUT /api/profile           {...}
//   GET    /api/providers               POST /api/providers        （環境變數供應商 env-N 唯讀，列在最前）
//   PATCH  /api/providers/:id           DELETE /api/providers/:id  （env-N → 403 env_provider_readonly）
//   PUT    /api/providers/:id/models    {models?:[...], embed_models?:[...]}
//   POST   /api/providers/:id/discover  向上游 /models 取清單（不寫入；env-N 用環境變數 Key）
//   GET    /api/models/grouped          聊天模型選單（依供應商分組，只含聊天模型）
//   GET    /api/conversations           POST /api/conversations   （含 messages 時整份覆蓋）
//   GET    /api/conversations/:id       PATCH / PUT / DELETE /api/conversations/:id
//   POST   /api/conversations/:id/messages  {messages:[...]}       串流結束後追加
//   GET    /api/{projects|documents|skills|memories|prompts}[?q=&project_id=]
//   POST   /api/{kind}   GET|PATCH|DELETE /api/{kind}/:id
//   GET    /api/documents/search?q=&project_id=
//   GET    /api/files[?project_id=]      POST /api/files {filename, mime, size, project_id?} → presigned PUT
//   POST   /api/files/:id/complete      {text?, title?, extract, pages?} 上傳完成、寫入知識庫
//   GET    /api/files/:id/download[?inline=1]  → {url}（presigned GET，5 分鐘）
//   DELETE /api/files/:id
//   GET    /api/mcp/servers             POST /api/mcp/servers {name,url,token?,header_name?}  PATCH|DELETE /api/mcp/servers/:id  POST /api/mcp/servers/:id/refresh
//   POST   /api/mcp/call                {name, arguments}（前端使用者允許後才呼叫）
//   POST   /api/tools/call              {name, arguments}：docs__* 內建文件工具、web__* 內建網路搜尋，其餘轉 MCP（前端統一呼叫）
//   GET    /api/search/web              PUT /api/search/web {provider:'jina'|'tavily'|'off', api_key, key_provider, maxResults, snippetChars, contextChars}
//   GET    /api/search/status           PUT /api/search/config {keyword: 'auto'|'bm25'|'bigram'|null}（關鍵字引擎）
//   GET    /api/embeddings/status       PUT /api/embeddings/config {provider_id, model} | {reset:true}（關閉）   POST /api/embeddings/backfill
//   GET    /api/admin/keys              POST /api/admin/rekey（金鑰輪替後重新加密）
//   GET    /api/backup[?table=&cursor=] 分頁匯出   POST /api/backup/restore {table, rows}
//   POST   /api/memories/suggest       {messages, provider_id, model} → 建議（不寫入）
//   POST   /api/providers/:id/models/probe  {model_id, kind:'vision'|'tools'} 實際測試模型能力並保存（model_caps）
//   PUT    /api/providers/:id/models/caps   {model_id, vision?, tools?, reasoning?, effort?, reset?} 手動覆寫能力
//   GET    /api/agents[?lang=]          PUT /api/agents {overrides?, custom?, active_agent?}（Agent／角色與權限）
//   GET    /api/tool-policy             PUT /api/tool-policy {mode, max_rounds, parallel, rule_text, role_overrides, priority}
import { errorJson, json } from './config.js'
import { requireAuth } from './auth.js'
import { bodyErrorMessage, readJsonBody } from './body.js'
import { getDb } from './db.js'
import { chatCompletionsUrl, fetchWithTimeout, modelsUrl, upstreamHeaders } from './providers.js'
import {
  capKey, detectCaps, effectiveCaps, getCapsMap, interpretProbe, looksLikeEmbedding, rememberMetaCaps, setModelCaps, toolsProbeBody, visionProbeBody,
} from './model_caps.js'
import {
  ACTIVE_AGENT_SETTING, AGENTS_SETTING, DEFAULT_GROUPS, GROUPS, cleanAgentsSetting, listAgents, resolveAgent, toolGroup, toolPolicyFor,
} from './agents.js'
import { TOOL_POLICY_SETTING, cleanToolPolicy, defaultToolRule, getToolPolicy } from './tool_policy.js'
import { autoToolRole, toolRole, toolServerId } from './tool_roles.js'
import { resolveAllTools } from './doc_tools.js'
import { resolveMcpTools } from './mcp.js'
import {
  createProvider, deleteProvider, envProviderErrors, keyStatus, rekeyProviders, groupedModels, listProviders, providerCredentials, setProviderModels, updateProvider,
} from './repo/providers.js'
import {
  ENTITIES, createEntity, deleteEntity, getEntity, getProfile, getSettings, listEntities, putProfile, putSettings,
  searchDocuments, updateEntity,
} from './repo/entities.js'
import {
  appendMessages, deleteConversation, getConversation, listConversations, updateConversation, upsertConversation,
} from './repo/conversations.js'
import { completeFile, createPendingFile, deleteFile, getFile, listFiles, maxUploadBytes } from './repo/files.js'
import { createStorage } from './storage.js'
import { handleMemorySuggest } from './memory_suggest.js'
import { backfillEmbeddings, embeddingStatus, hybridSearch, setEmbeddingConfig } from './embeddings.js'
import { keywordStatus, setKeywordMode } from './keyword_search.js'
import { callDocTool, isDocTool } from './doc_tools.js'
import { callWebTool, isWebTool } from './web_tool.js'
import { callMcpTool, createMcpServer, deleteMcpServer, listMcpServers, refreshMcpServer, rekeyMcpSecrets, updateMcpServer } from './mcp.js'
import { rekeyWebSearchSecrets, setWebSearchConfig, webSearchStatus } from './web_search_config.js'
import { BACKUP_FORMAT, BACKUP_VERSION, TABLE_ORDER, exportPage, restoreRows } from './backup.js'

const ID = '([A-Za-z0-9_-]{1,100})'
const publicSettings = (s) => Object.fromEntries(Object.entries(s || {}).filter(([k]) => !k.startsWith('secret.')))
const KINDS = Object.keys(ENTITIES).join('|')

function needStorage(env) {
  const storage = createStorage(env)
  if (!storage) {
    const err = new Error('物件儲存未設定（STORAGE_ENDPOINT / STORAGE_BUCKET / STORAGE_ACCESS_KEY_ID / STORAGE_SECRET_ACCESS_KEY）')
    err.status = 503
    throw err
  }
  return storage
}

const ROUTES = [
  // 部署時由 Edge Function 接手同一路徑；這裡供 netlify dev / 測試使用
  ['POST', /^\/api\/memories\/suggest$/, async ({ request, env, db, body }) => handleMemorySuggest(request, env, db, { body })],
  ['GET', /^\/api\/files$/, async ({ db, url }) => json({ ok: true, files: await listFiles(db, { projectId: url.searchParams.get('project_id') || undefined }) })],
  ['POST', /^\/api\/files$/, async ({ db, env, body }) => {
    const storage = needStorage(env)
    const file = await createPendingFile(db, env, body)
    const upload = await storage.uploadUrl(file.storage_key)
    delete file.storage_key
    return json({ ok: true, file, upload: { ...upload, headers: { 'Content-Type': file.mime } }, max_bytes: maxUploadBytes(env) }, 201)
  }],
  ['POST', new RegExp(`^/api/files/${ID}/complete$`), async ({ db, env, body, m }) => {
    const out = await completeFile(db, env, needStorage(env), m[1], body)
    return out ? json({ ok: true, ...out }) : errorJson('找不到資料', 404, 'not_found')
  }],
  ['GET', new RegExp(`^/api/files/${ID}$`), async ({ db, m }) => found(await getFile(db, m[1]), 'file')],
  ['GET', new RegExp(`^/api/files/${ID}/download$`), async ({ db, env, m, url }) => {
    const storage = needStorage(env)
    const file = await getFile(db, m[1], undefined, { withKey: true })
    if (!file || file.status === 'pending') return errorJson('找不到資料', 404, 'not_found')
    const inline = url.searchParams.get('inline') === '1'
    return json({ ok: true, url: await storage.downloadUrl(file.storage_key, { filename: file.filename, mime: file.mime, inline }) })
  }],
  ['DELETE', new RegExp(`^/api/files/${ID}$`), async ({ db, env, m }) => ok(await deleteFile(db, createStorage(env), m[1]))],

  ['GET', /^\/api\/settings$/, async ({ db }) => json({ ok: true, settings: publicSettings(await getSettings(db)) })],
  ['PUT', /^\/api\/settings$/, async ({ db, body }) => {
    const patch = body.settings || body
    if (Object.keys(patch || {}).some((k) => k.startsWith('secret.'))) return errorJson('secret.* 設定只能經專用 API 修改', 400, 'bad_request')
    return json({ ok: true, settings: publicSettings(await putSettings(db, patch)) })
  }],
  ['GET', /^\/api\/profile$/, async ({ db }) => json({ ok: true, profile: await getProfile(db) })],
  ['PUT', /^\/api\/profile$/, async ({ db, body }) => json({ ok: true, profile: await putProfile(db, body.profile || body) })],

  ['GET', /^\/api\/providers$/, async ({ db, env }) => json({ ok: true, providers: withCaps(await listProviders(db, env), await getCapsMap(db)), env_errors: envProviderErrors(env) })],
  ['POST', /^\/api\/providers$/, async ({ db, env, body }) => json({ ok: true, provider: await createProvider(db, env, body) }, 201)],
  ['PATCH', new RegExp(`^/api/providers/${ID}$`), async ({ db, env, body, m }) => found(await updateProvider(db, env, m[1], body), 'provider')],
  ['DELETE', new RegExp(`^/api/providers/${ID}$`), async ({ db, m }) => ok(await deleteProvider(db, m[1]))],
  ['PUT', new RegExp(`^/api/providers/${ID}/models$`), async ({ db, env, body, m }) => found(await setProviderModels(db, env, m[1], body), 'provider')],
  ['POST', new RegExp(`^/api/providers/${ID}/discover$`), async ({ db, env, m, request }) => discoverModels(db, env, m[1], request)],
  ['POST', new RegExp(`^/api/providers/${ID}/models/probe$`), async ({ db, env, body, m, request }) => probeModel(db, env, m[1], body, request)],
  ['PUT', new RegExp(`^/api/providers/${ID}/models/caps$`), async ({ db, body, m }) => {
    const modelId = String(body.model_id || '').trim().slice(0, 200)
    if (!modelId) return errorJson('缺少 model_id', 400, 'bad_request')
    const patch = { source: 'manual' }
    for (const k of ['vision', 'tools', 'reasoning']) if (typeof body[k] === 'boolean') patch[k] = body[k]
    if (typeof body.effort === 'string') patch.effort = body.effort
    if (body.reset) patch.reset = true
    return json({ ok: true, model_id: modelId, caps: await setModelCaps(db, m[1], modelId, patch, { force: true }) })
  }],
  ['GET', /^\/api\/models\/grouped$/, async ({ db, env }) => {
    const map = await getCapsMap(db)
    const groups = (await groupedModels(db, env)).map((g) => ({
      ...g, models: g.models.map((x) => ({ ...x, caps: publicCaps(effectiveCaps(map[capKey(g.provider.id, x.id)], x.id)) })),
    }))
    return json({ ok: true, groups })
  }],

  // Agent／角色（內建角色覆寫＋自訂 Agent＋權限）
  ['GET', /^\/api\/agents$/, async ({ db, url }) => json({ ok: true, ...(await agentsPayload(db, url.searchParams.get('lang'))) })],
  ['PUT', /^\/api\/agents$/, async ({ db, body, url }) => {
    const cur = cleanAgentsSetting((await getSettings(db))[AGENTS_SETTING])
    const patch = {}
    if (body.overrides !== undefined || body.custom !== undefined) {
      const next = cleanAgentsSetting({
        overrides: body.overrides !== undefined ? body.overrides : cur.overrides,
        custom: body.custom !== undefined ? body.custom : cur.custom,
      })
      patch[AGENTS_SETTING] = Object.keys(next.overrides).length || next.custom.length ? next : null
    }
    if (body.active_agent !== undefined) {
      const id = String(body.active_agent || '').slice(0, 40)
      patch[ACTIVE_AGENT_SETTING] = id && /^[a-z0-9][a-z0-9_-]{0,39}$/.test(id) ? id : null
    }
    if (Object.keys(patch).length) await putSettings(db, patch)
    return json({ ok: true, ...(await agentsPayload(db, body.lang || url.searchParams.get('lang'))) })
  }],
  // 工具規則
  ['GET', /^\/api\/tool-policy$/, async ({ db, env }) => json({ ok: true, ...(await toolPolicyPayload(db, env)) })],
  ['PUT', /^\/api\/tool-policy$/, async ({ db, env, body }) => {
    const next = cleanToolPolicy(body.policy || body)
    await putSettings(db, { [TOOL_POLICY_SETTING]: next })
    return json({ ok: true, ...(await toolPolicyPayload(db, env)) })
  }],

  ['GET', /^\/api\/conversations$/, async ({ db, url }) => json({
    ok: true,
    conversations: await listConversations(db, {
      projectId: url.searchParams.get('project_id') || undefined,
      since: url.searchParams.get('since') || undefined,
      archived: url.searchParams.has('archived') ? url.searchParams.get('archived') === '1' : undefined,
    }),
  })],
  ['POST', /^\/api\/conversations$/, async ({ db, body }) => json({ ok: true, conversation: await upsertConversation(db, body) }, 201)],
  ['GET', new RegExp(`^/api/conversations/${ID}$`), async ({ db, m }) => found(await getConversation(db, m[1]), 'conversation')],
  ['PUT', new RegExp(`^/api/conversations/${ID}$`), async ({ db, body, m }) => json({ ok: true, conversation: await upsertConversation(db, { ...body, id: m[1] }) })],
  ['PATCH', new RegExp(`^/api/conversations/${ID}$`), async ({ db, body, m }) => found(await updateConversation(db, m[1], body), 'conversation')],
  ['DELETE', new RegExp(`^/api/conversations/${ID}$`), async ({ db, m }) => ok(await deleteConversation(db, m[1]))],
  ['POST', new RegExp(`^/api/conversations/${ID}/messages$`), async ({ db, body, m }) => {
    const r = await appendMessages(db, m[1], body.messages)
    return r ? json(r) : errorJson('找不到對話', 404, 'not_found')
  }],

  ['GET', /^\/api\/documents\/search$/, async ({ db, env, url }) => json({
    ok: true,
    ...(await hybridSearch(db, env, url.searchParams.get('q'), { projectId: url.searchParams.get('project_id') || undefined })),
  })],
  // 關鍵字檢索引擎（0004：中文斷詞 + BM25；退路為二字組）
  ['GET', /^\/api\/search\/status$/, async ({ db, env }) => json({ ok: true, status: await keywordStatus(db, env) })],
  ['PUT', /^\/api\/search\/config$/, async ({ db, env, body }) => {
    try { await setKeywordMode(db, body?.keyword ?? null) } catch (err) { return errorJson(err.message, err.status || 400, 'bad_request') }
    return json({ ok: true, status: await keywordStatus(db, env) })
  }],
  // MCP 遠端工具（面板設定；工具呼叫需前端使用者按「允許」）
  ['GET', /^\/api\/mcp\/servers$/, async ({ db, env }) => json({ ok: true, ...(await listMcpServers(db, env)) })],
  ['POST', /^\/api\/mcp\/servers$/, async ({ db, env, body }) => mcpOut(async () => ({ server: await createMcpServer(db, env, body || {}) }), 201)],
  ['PATCH', new RegExp(`^/api/mcp/servers/${ID}$`), async ({ db, env, body, m }) => mcpOut(async () => {
    const server = await updateMcpServer(db, env, m[1], body || {})
    return body && body.move ? { server, order: (await listMcpServers(db, env)).servers.map((s) => s.id) } : { server }
  })],
  ['POST', new RegExp(`^/api/mcp/servers/${ID}/refresh$`), async ({ db, env, m }) => mcpOut(async () => ({ server: await refreshMcpServer(db, env, m[1]) }))],
  ['DELETE', new RegExp(`^/api/mcp/servers/${ID}$`), async ({ db, m }) => ok(await deleteMcpServer(db, m[1]))],
  ['POST', /^\/api\/mcp\/call$/, async ({ db, env, body }) => mcpOut(async () => {
    await assertAgentAllows(db, body)
    return { result: await callMcpTool(db, env, body || {}) }
  })],
  // 統一工具呼叫：docs__ 開頭＝內建文件工具（寫入類由前端先取得使用者允許），web__＝內建網路搜尋（唯讀），其餘＝MCP
  ['POST', /^\/api\/tools\/call$/, async ({ db, env, body }) => mcpOut(async () => {
    const name = body && body.name
    // 目前 Agent 禁止的工具：伺服器拒絕（Agent 一律從設定載入，不信任前端送來的權限）
    await assertAgentAllows(db, body)
    if (isDocTool(name)) return { result: await callDocTool(db, env, body || {}) }
    if (isWebTool(name)) return { result: await callWebTool(db, env, body || {}) }
    return { result: await callMcpTool(db, env, body || {}) }
  })],
  // 網頁搜尋供應商（面板：Jina / Tavily，Key 加密存 Neon）
  ['GET', /^\/api\/search\/web$/, async ({ db, env }) => json({ ok: true, status: await webSearchStatus(db, env) })],
  ['PUT', /^\/api\/search\/web$/, async ({ db, env, body }) => {
    try { return json({ ok: true, status: await setWebSearchConfig(db, env, body || {}) }) } catch (err) { return errorJson(err.message, err.status || 400, 'bad_request') }
  }],
  // 語意檢索（第五階段）
  ['GET', /^\/api\/embeddings\/status$/, async ({ db, env }) => json({ ok: true, status: await embeddingStatus(db, env) })],
  ['PUT', /^\/api\/embeddings\/config$/, async ({ db, env, body }) => {
    const config = await setEmbeddingConfig(db, env, body)
    return json({ ok: true, config, status: await embeddingStatus(db, env) })
  }],
  ['POST', /^\/api\/embeddings\/backfill$/, async ({ db, env, request }) => json({ ok: true, ...(await backfillEmbeddings(db, env, { signal: request.signal })) })],
  // 金鑰輪替
  ['GET', /^\/api\/admin\/keys$/, async ({ db, env }) => json({ ok: true, keys: await keyStatus(db, env) })],
  ['POST', /^\/api\/admin\/rekey$/, async ({ db, env }) => {
    const r = await rekeyProviders(db, env)
    const w = await rekeyWebSearchSecrets(db, env)
    const mc = await rekeyMcpSecrets(db, env)
    return json({ ok: true, ...r, rekeyed: r.rekeyed + w.rekeyed + mc.rekeyed, failed: [...r.failed, ...w.failed, ...mc.failed], keys: await keyStatus(db, env) })
  }],
  // 備份
  ['GET', /^\/api\/backup$/, async ({ db, url }) => {
    const table = url.searchParams.get('table')
    if (!table) return json({ ok: true, format: BACKUP_FORMAT, version: BACKUP_VERSION, tables: TABLE_ORDER })
    return json({ ok: true, ...(await exportPage(db, table, url.searchParams.get('cursor'))) })
  }],
  ['POST', /^\/api\/backup\/restore$/, async ({ db, body }) => json({ ok: true, ...(await restoreRows(db, String(body.table || ''), body.rows)) })],
  ['GET', new RegExp(`^/api/(${KINDS})$`), async ({ db, url, m }) => json({
    ok: true,
    items: await listEntities(db, m[1], {
      q: url.searchParams.get('q') || undefined,
      projectId: url.searchParams.has('project_id') ? url.searchParams.get('project_id') : undefined,
      since: url.searchParams.get('since') || undefined,
      full: url.searchParams.get('full') === '1' ? true : url.searchParams.get('full') === 'compact' ? 'compact' : false,
      limit: url.searchParams.get('limit') || undefined,
    }),
  })],
  ['POST', new RegExp(`^/api/(${KINDS})$`), async ({ db, body, m }) => json({ ok: true, item: await createEntity(db, m[1], body) }, 201)],
  ['GET', new RegExp(`^/api/(${KINDS})/${ID}$`), async ({ db, m }) => found(await getEntity(db, m[1], m[2]), 'item')],
  ['PATCH', new RegExp(`^/api/(${KINDS})/${ID}$`), async ({ db, body, m }) => found(await updateEntity(db, m[1], m[2], body), 'item')],
  ['DELETE', new RegExp(`^/api/(${KINDS})/${ID}$`), async ({ db, m }) => ok(await deleteEntity(db, m[1], m[2]))],
]

async function mcpOut(fn, status = 200) {
  try { return json({ ok: true, ...(await fn()) }, status) } catch (err) { return errorJson(err.message || 'MCP 錯誤', err.status || 400, 'mcp_error') }
}

function found(value, key) {
  return value ? json({ ok: true, [key]: value }) : errorJson('找不到資料', 404, 'not_found')
}
function ok(done) {
  return done ? json({ ok: true }) : errorJson('找不到資料', 404, 'not_found')
}

// ── 模型能力 ─────────────────────────────────────────
const publicCaps = (c) => ({ vision: !!c.vision, tools: c.tools !== false, reasoning: c.reasoning !== false, effort: c.effort || '', source: c.source || 'heuristic' })

function withCaps(providers, map) {
  return providers.map((p) => ({
    ...p,
    models: (p.models || []).map((x) => ({ ...x, caps: publicCaps(effectiveCaps(map[capKey(p.id, x.model_id)], x.model_id)) })),
  }))
}

async function probeModel(db, env, id, body, request) {
  const modelId = String((body && (body.model_id || body.model)) || '').trim().slice(0, 200)
  const kind = body && body.kind === 'tools' ? 'tools' : 'vision'
  if (!modelId) return errorJson('缺少 model_id', 400, 'bad_request')
  const cred = await providerCredentials(db, env, id)
  let upstream
  try {
    upstream = await fetchWithTimeout(chatCompletionsUrl(cred.baseUrl), {
      method: 'POST',
      headers: { ...upstreamHeaders(cred.apiKey), Accept: 'application/json' },
      body: JSON.stringify(kind === 'tools' ? toolsProbeBody(modelId) : visionProbeBody(modelId)),
      signal: request.signal,
    }, 40_000)
  } catch {
    return errorJson('無法連線到供應商（測試逾時或網路錯誤）', 502, 'provider_unreachable')
  }
  let data = null
  let detail = ''
  const text = await upstream.text().catch(() => '')
  try { data = JSON.parse(text) } catch {
    // 部分供應商忽略 stream:false 仍回 SSE：把 SSE 合併成一則訊息
    if (/^\s*data:/m.test(text)) data = sseToMessage(text)
  }
  if (!upstream.ok) {
    const e = data && (data.error?.message || data.message || data.error)
    detail = typeof e === 'string' ? e : (e ? JSON.stringify(e) : text.slice(0, 300))
  }
  const result = interpretProbe(kind, upstream.status, data, detail)
  let caps
  if (result.supported === true || result.supported === false) {
    caps = await setModelCaps(db, id, modelId, { source: 'probe', [kind]: result.supported, probe: { [kind]: result.detail } }, { force: true })
  } else {
    caps = effectiveCaps((await getCapsMap(db))[capKey(id, modelId)], modelId)
  }
  return json({ ok: true, kind, model_id: modelId, supported: result.supported, detail: result.detail, caps: publicCaps(caps) })
}

function sseToMessage(text) {
  let content = ''
  const calls = []
  for (const line of String(text).split('\n')) {
    const t = line.trim()
    if (!t.startsWith('data:')) continue
    const d = t.slice(5).trim()
    if (!d || d === '[DONE]') continue
    try {
      const p = JSON.parse(d)
      const delta = p.choices && p.choices[0] && (p.choices[0].delta || p.choices[0].message)
      if (delta && typeof delta.content === 'string') content += delta.content
      if (delta && Array.isArray(delta.tool_calls)) for (const c of delta.tool_calls) if (c && c.function && c.function.name) calls.push({ function: { name: c.function.name } })
    } catch {}
  }
  return { choices: [{ message: { content, tool_calls: calls } }] }
}

// ── Agent／工具規則 ───────────────────────────────────
async function agentsPayload(db, lang) {
  const s = await getSettings(db)
  const agents = listAgents(s[AGENTS_SETTING], lang || 'zh-TW')
  const active = typeof s[ACTIVE_AGENT_SETTING] === 'string' && agents.some((a) => a.id === s[ACTIVE_AGENT_SETTING]) ? s[ACTIVE_AGENT_SETTING] : 'none'
  return { agents, active_agent: active, setting: cleanAgentsSetting(s[AGENTS_SETTING]), groups: GROUPS, default_groups: DEFAULT_GROUPS }
}

/** 被目前 Agent 禁止的工具 → 403。沒送 agent_id 時用 settings.active_agent。 */
async function assertAgentAllows(db, body) {
  const name = String((body && body.name) || '')
  if (!name) return
  const s = await getSettings(db)
  const agent = await resolveAgent(db, body && typeof body.agent_id === 'string' ? body.agent_id : '', { settings: s })
  const policy = cleanToolPolicy(s[TOOL_POLICY_SETTING])
  if (policy.mode === 'none') throw Object.assign(new Error('工具規則設為「禁止工具」，無法執行工具'), { status: 403 })
  // MCP 工具的說明（判斷是否屬於「讀取網頁」群組）
  let desc = ''
  const sid = toolServerId(name)
  if (sid && Array.isArray(s['mcp.servers'])) {
    const srv = s['mcp.servers'].find((x) => x && x.id === sid)
    const tool = srv && (srv.tools || []).find((t) => t && name === `${sid}__${String(t.name).replace(/[^A-Za-z0-9_-]/g, '_')}`.slice(0, 64))
    if (tool) desc = tool.description || ''
  }
  if (toolPolicyFor(agent, name, desc, policy.role_overrides) === 'deny') {
    throw Object.assign(new Error(`目前角色「${agent ? agent.name : ''}」不允許使用這個工具`), { status: 403 })
  }
}

async function toolPolicyPayload(db, env) {
  const policy = await getToolPolicy(db)
  let tools = []
  try { tools = await resolveAllTools(db, resolveMcpTools, undefined, env) } catch {}
  let servers = []
  try { servers = (await listMcpServers(db, env)).servers } catch {}
  const serverName = Object.fromEntries(servers.map((x) => [x.id, x.name]))
  return {
    policy,
    default_rule: defaultToolRule(tools, policy),
    tools: tools.map((t) => {
      const f = t.function || {}
      const sid = toolServerId(f.name)
      return {
        name: f.name, description: String(f.description || '').slice(0, 300),
        role: toolRole(f.name, f.description, policy.role_overrides) || 'other', auto_role: autoToolRole(f.name, f.description) || 'other',
        server_id: sid, server_name: sid ? (serverName[sid] || sid) : (f.name.startsWith('docs__') ? '文件' : '網路'),
        group: toolGroup(f.name, f.description, policy.role_overrides),
      }
    }),
    servers: servers.map((x) => ({ id: x.id, name: x.name, enabled: x.enabled })),
  }
}

async function discoverModels(db, env, id, request) {
  const cred = await providerCredentials(db, env, id)
  let upstream
  try {
    upstream = await fetchWithTimeout(modelsUrl(cred.baseUrl), {
      headers: { ...upstreamHeaders(cred.apiKey), Accept: 'application/json' },
      signal: request.signal,
    }, 20_000)
  } catch {
    return errorJson('無法連線到供應商', 502, 'provider_unreachable')
  }
  if (!upstream.ok) return errorJson(`供應商回傳 HTTP ${upstream.status}`, 502, 'provider_error')
  let data
  try { data = await upstream.json() } catch { return errorJson('供應商回應格式不正確', 502, 'bad_provider_json') }
  const rows = Array.isArray(data.data) ? data.data : Array.isArray(data.models) ? data.models : []
  const items = []
  const seen = new Set()
  for (const r of rows) {
    // Gemini 原生格式的 name 是 models/gemini-…，OpenAI 相容端點用 id
    let mid = typeof r === 'string' ? r : r && (r.id || r.name)
    if (typeof mid !== 'string' || !mid || mid.length >= 200) continue
    if (typeof r === 'object' && !r.id && /^models\//.test(mid)) mid = mid.slice(7)
    if (seen.has(mid)) continue
    seen.add(mid)
    const row = typeof r === 'object' ? r : null
    items.push({
      id: mid,
      name: row && typeof (row.display_name || row.displayName || row.name) === 'string' && (row.display_name || row.displayName || row.name) !== mid ? String(row.display_name || row.displayName || row.name).slice(0, 200) : '',
      caps: detectCaps(mid, row),
      embed: looksLikeEmbedding(mid, row),
      context_length: row && Number(row.context_length || row.inputTokenLimit || row.context_window) || null,
    })
    if (items.length >= 1000) break
  }
  // 供應商有給中繼資料（例如 OpenRouter）時記下能力，不覆蓋測試或手動設定
  try { await rememberMetaCaps(db, id, items) } catch (err) { console.error('remember caps failed', err && err.message) }
  return json({ ok: true, models: items.map((x) => x.id), items })
}

/** 回傳 Response；路徑不屬於資料 API 時回 null。 */
export async function dataRoute(request, env, path, method) {
  const candidates = ROUTES.filter(([, re]) => re.test(path))
  if (!candidates.length) return null
  const route = candidates.find(([verb]) => verb === method)
  if (!route) return errorJson('Method not allowed', 405)
  if (!(await requireAuth(request, env))) return errorJson('請先登入', 401, 'unauthorized')
  const db = getDb(env)
  if (!db) return errorJson('伺服器未設定 DATABASE_URL', 503, 'storage_disabled')

  let body = {}
  if (['POST', 'PUT', 'PATCH'].includes(method) && !/\/discover$/.test(path)) {
    try { body = await readJsonBody(request) } catch (err) {
      return errorJson(bodyErrorMessage(err), err.message === 'PAYLOAD_TOO_LARGE' ? 413 : 400, 'invalid_body')
    }
  }
  try {
    return await route[2]({ request, env, db, body, url: new URL(request.url), m: path.match(route[1]) })
  } catch (err) {
    const msg = err && err.message ? String(err.message) : ''
    if (err && err.status === 503) return errorJson(msg, 503, 'storage_not_configured')
    if (err && err.code === 'env_provider_readonly') return errorJson(msg, 403, err.code)
    // 使用者輸入錯誤（中文訊息）回 400；資料庫 / 程式錯誤不洩漏細節。
    if (/[\u4e00-\u9fff]/.test(msg)) return errorJson(msg.slice(0, 300), 400, 'invalid_input')
    console.error('data route failed', path, err && err.stack ? err.stack : err)
    return errorJson('伺服器發生錯誤', 500, 'internal_error')
  }
}

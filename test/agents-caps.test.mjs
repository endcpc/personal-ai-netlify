// 模型能力（視覺／工具／推理）偵測與保存、Agent 權限、工具規則：單元測試＋API（PGlite）＋handleChat 套用。
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { PGlite } from '@electric-sql/pglite'
import { pg_trgm } from '@electric-sql/pglite/contrib/pg_trgm'

import app from '../src/app.js'
import { createSession } from '../src/auth.js'
import { putSettings, getSettings } from '../src/repo/entities.js'
import { capsFromMeta, capsFromName, detectCaps, effectiveCaps, interpretProbe, reasoningEffort, looksLikeEmbedding } from '../src/model_caps.js'
import { applyAgentPermissions, cleanAgentsSetting, listAgents, toolPolicyFor, agentSystemPrompt, BUILTIN_AGENTS } from '../src/agents.js'
import { buildToolRule, cleanToolPolicy, NEEDED_RULE } from '../src/tool_policy.js'
import { toolChoiceRule, toolRole, tagToolDescriptions } from '../src/tool_roles.js'
import { handleChat, cleanImages, IMAGE_PLACEHOLDER } from '../src/chat.js'
import { chatConfig } from '../src/chat_hooks.js'

const read = (p) => fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8')
async function makeDb() {
  const pg = new PGlite({ extensions: { pg_trgm } })
  await pg.exec(read('db/migrations/0001_init.sql'))
  await pg.exec(read('db/migrations/0003_model_kinds.sql'))
  return {
    query: async (text, params = []) => (await pg.query(text, params)).rows,
    tx: (st) => pg.transaction(async (t) => { const out = []; for (const [q, p] of st) out.push((await t.query(q, p || [])).rows); return out }),
  }
}
const fn = (name, description = '') => ({ type: 'function', function: { name, description, parameters: { type: 'object', properties: {} } } })
const RED = 'data:image/jpeg;base64,' + Buffer.from('fakejpeg').toString('base64')

test('caps: name heuristics, metadata, effective merge, reasoning effort', () => {
  assert.equal(capsFromName('gpt-4o-mini').vision, true)
  assert.equal(capsFromName('Qwen/Qwen2.5-VL-7B-Instruct').vision, true)
  assert.equal(capsFromName('glm-4.5v').vision, true)
  assert.equal(capsFromName('meta-llama/llama-4-scout').vision, true)
  assert.equal(capsFromName('deepseek-chat').vision, false)
  assert.equal(capsFromName('o3-mini').vision, false)
  assert.equal(capsFromName('text-embedding-3-small').vision, false)
  assert.equal(capsFromName('llama3').tools, true)
  assert.equal(capsFromName('llama3').reasoning, true)
  // OpenRouter 中繼資料
  const or = { id: 'x/y', architecture: { input_modalities: ['text', 'image'], output_modalities: ['text'] }, supported_parameters: ['tools', 'tool_choice', 'reasoning'] }
  assert.deepEqual(capsFromMeta(or), { vision: true, tools: true, reasoning: true })
  assert.deepEqual(capsFromMeta({ architecture: { modality: 'text->text' }, supported_parameters: ['temperature'] }), { vision: false, tools: false })
  assert.deepEqual(capsFromMeta({ capabilities: { vision: false, function_calling: true } }), { vision: false, tools: true })
  assert.deepEqual(detectCaps('gpt-4o', null), { vision: true, tools: true, reasoning: true, source: 'heuristic' })
  assert.equal(detectCaps('gpt-4o', { architecture: { input_modalities: ['text'] } }).vision, false)
  assert.equal(detectCaps('gpt-4o', { architecture: { input_modalities: ['text'] } }).source, 'meta')
  assert.equal(looksLikeEmbedding('text-embedding-3-small'), true)
  assert.equal(looksLikeEmbedding('gpt-4o'), false)
  // 保存值覆蓋推測
  assert.equal(effectiveCaps({ vision: true, source: 'manual' }, 'deepseek-chat').vision, true)
  assert.equal(effectiveCaps(null, 'deepseek-chat').vision, false)
  // 推理強度：reasoning=false 不送；Agent > 模型 > 環境變數；off 關閉
  assert.equal(reasoningEffort({ reasoning: false, effort: 'high' }, { CHAT_REASONING_EFFORT: 'low' }), '')
  assert.equal(reasoningEffort({ reasoning: true, effort: '' }, { CHAT_REASONING_EFFORT: 'low' }), 'low')
  assert.equal(reasoningEffort({ reasoning: true, effort: 'high' }, { CHAT_REASONING_EFFORT: 'low' }), 'high')
  assert.equal(reasoningEffort({ reasoning: true, effort: 'high' }, {}, 'off'), '')
  assert.equal(reasoningEffort({ reasoning: true, effort: 'off' }, { CHAT_REASONING_EFFORT: 'low' }), '')
})

test('caps: probe interpretation', () => {
  const ok = interpretProbe('vision', 200, { choices: [{ message: { content: 'Red' } }] })
  assert.equal(ok.supported, true)
  assert.equal(interpretProbe('vision', 200, { choices: [{ message: { content: 'I cannot see images' } }] }).supported, false)
  assert.equal(interpretProbe('vision', 400, null, 'image_url is not supported for this model').supported, false)
  assert.equal(interpretProbe('vision', 401, null, 'bad key').supported, null)
  assert.equal(interpretProbe('tools', 200, { choices: [{ message: { tool_calls: [{ function: { name: 'get_magic_number', arguments: '{}' } }] } }] }).supported, true)
  assert.equal(interpretProbe('tools', 200, { choices: [{ message: { content: '7' } }] }).supported, false)
})

test('agents: zh-TW built-ins, overrides, custom, permissions', () => {
  const zh = listAgents(null, 'zh-TW')
  assert.ok(zh.length >= 12)
  assert.equal(zh.find((a) => a.id === 'dev').name, '資深工程師')
  assert.equal(zh.find((a) => a.id === 'none').name, '通用助理')
  assert.ok(zh.find((a) => a.id === 'translator').prompt.includes('繁體中文'))
  assert.equal(listAgents(null, 'es').find((a) => a.id === 'dev').name, 'Programador senior')
  assert.equal(listAgents(null, 'en').find((a) => a.id === 'review').name, 'Code reviewer')
  // 每個內建角色都有 zh-TW 與 en 名稱
  for (const b of BUILTIN_AGENTS) { assert.ok(b.name['zh-TW'], b.id); assert.ok(b.name.en, b.id) }
  // 清理：不合法 id、重複、內建 id 不能當自訂
  const s = cleanAgentsSetting({
    overrides: { dev: { prompt: '自訂提示', permissions: { groups: { web: 'deny', bogus: 'auto' } } }, nope: { name: 'x' } },
    custom: [{ id: 'mine', name: '我的', icon: '🦊', permissions: { groups: { docs_write: 'auto' }, mcp: { mcpab: 'deny' }, tools: { 'mcpcd__fetch': 'auto' } } }, { id: 'dev', name: 'dup' }, { id: 'Bad Id' }],
  })
  assert.deepEqual(Object.keys(s.overrides), ['dev'])
  assert.deepEqual(s.overrides.dev.permissions, { groups: { web: 'deny' } })
  assert.deepEqual(s.custom.map((a) => a.id), ['mine'])
  const list = listAgents(s, 'zh-TW')
  const dev = list.find((a) => a.id === 'dev')
  assert.equal(dev.prompt, '自訂提示')
  assert.equal(dev.permissions.groups.web, 'deny')
  assert.equal(dev.permissions.groups.docs_read, 'auto')
  assert.match(agentSystemPrompt(dev), /^【目前角色：.*資深工程師】自訂提示$/)
  assert.equal(agentSystemPrompt(list.find((a) => a.id === 'none')), '')
  const mine = list.find((a) => a.id === 'mine')
  // 預設：唯讀自動、寫入與 MCP 詢問
  const none = list.find((a) => a.id === 'none')
  assert.equal(toolPolicyFor(none, 'web__search'), 'auto')
  assert.equal(toolPolicyFor(none, 'docs__read'), 'auto')
  assert.equal(toolPolicyFor(none, 'docs__save'), 'ask')
  assert.equal(toolPolicyFor(none, 'mcpab__x'), 'ask')
  assert.equal(toolPolicyFor(mine, 'docs__save'), 'auto')
  assert.equal(toolPolicyFor(mine, 'mcpab__x'), 'deny')
  assert.equal(toolPolicyFor(mine, 'mcpcd__fetch'), 'auto')
  // 研究員：讀取網頁自動
  assert.equal(toolPolicyFor(list.find((a) => a.id === 'research'), 'mcpcd__fetch', 'Fetch a URL'), 'auto')
  const out = applyAgentPermissions([fn('web__search'), fn('docs__save'), fn('mcpab__x'), fn('mcpcd__fetch')], mine)
  assert.deepEqual(out.tools.map((t) => t.function.name), ['web__search', 'docs__save', 'mcpcd__fetch'])
  assert.deepEqual(out.policies, { web__search: 'auto', docs__save: 'auto', mcpcd__fetch: 'auto' })
  assert.deepEqual(applyAgentPermissions([fn('web__search')], dev).tools, [])
})

test('tool policy: overrides, priority, custom rule text, agent override, needed mode', () => {
  const tools = [fn('mcpa1__run_code', 'Execute python'), fn('mcpb2__fetch', 'Fetch a URL'), fn('mcpc3__snapshot', 'Snapshot something'), fn('web__search')]
  assert.equal(toolRole('mcpc3__snapshot', 'nothing'), '')
  // 覆寫分類（工具名或伺服器 id）與優先順序
  const p = cleanToolPolicy({ role_overrides: { mcpc3: 'fetch', mcpa1__run_code: 'other', bad: 'nope' }, priority: ['mcpc3', 'x y'], max_rounds: 99, mode: 'weird' })
  assert.deepEqual(p.role_overrides, { mcpc3: 'fetch', mcpa1__run_code: 'other' })
  assert.deepEqual(p.priority, ['mcpc3'])
  assert.equal(p.max_rounds, 20)
  assert.equal(p.mode, 'auto')
  const rule = toolChoiceRule(tools, { overrides: p.role_overrides, priority: p.priority })
  assert.match(rule, /用 mcpc3__snapshot、mcpb2__fetch 讀取（優先用 mcpc3__snapshot）/)
  assert.doesNotMatch(rule, /mcpa1__run_code/)
  const tagged = tagToolDescriptions(tagToolDescriptions(tools), { overrides: p.role_overrides })
  assert.match(tagged[2].function.description, /^【用途：讀取網頁】/)
  assert.equal(tagged[0].function.description, 'Execute python')
  // 自訂規則文字、Agent 覆寫、需要時才用、不平行
  assert.equal(buildToolRule(tools, { ...p, rule_text: '抓網頁優先用 X。' }, null), '抓網頁優先用 X。')
  assert.equal(buildToolRule(tools, { ...p, rule_text: '全域' }, { tool_rule: 'Agent 規則' }), 'Agent 規則')
  assert.ok(buildToolRule(tools, { ...p, mode: 'needed' }, null).endsWith(NEEDED_RULE))
  assert.match(buildToolRule(tools, { ...p, parallel: false }, null), /一次只呼叫一個工具/)
  assert.equal(buildToolRule([], p, null), '')
})

test('images: validation', () => {
  assert.deepEqual(cleanImages({}), [])
  assert.deepEqual(cleanImages({ images: [RED] }), [RED])
  assert.deepEqual(cleanImages({ image: { dataUrl: RED } }), [RED])
  assert.deepEqual(cleanImages({ images: ['https://example.com/a.png'] }), ['https://example.com/a.png'])
  assert.throws(() => cleanImages({ images: ['http://example.com/a.png'] }), /HTTPS/)
  assert.throws(() => cleanImages({ images: ['https://127.0.0.1/a.png'] }), /HTTPS/)
  assert.throws(() => cleanImages({ images: ['data:text/html;base64,AAAA'] }), /格式/)
  assert.throws(() => cleanImages({ images: ['data:image/png;base64,' + 'A'.repeat(2_100_000)] }), /太大/)
  assert.throws(() => cleanImages({ images: [RED, RED, RED, RED, RED] }), /最多/)
})

function chatRequest(body) {
  return new Request('https://example.com/api/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
}
function captureUpstream() {
  const orig = globalThis.fetch
  const bodies = []
  globalThis.fetch = async (url, init = {}) => {
    if (String(url).includes('/chat/completions')) {
      bodies.push(JSON.parse(init.body))
      return new Response('data: {"choices":[{"delta":{"content":"ok"}}]}\n\ndata: [DONE]\n\n', { headers: { 'content-type': 'text/event-stream' } })
    }
    return orig(url, init)
  }
  return { bodies, restore: () => { globalThis.fetch = orig } }
}
const provider = async () => ({ baseUrl: 'https://llm.example.com/v1', apiKey: 'k', model: 'm1', providerId: 'p1' })
const allTools = async () => [fn('web__search', '搜尋網路'), fn('docs__read', '讀取'), fn('docs__save', '儲存'), fn('mcpab__thing', 'A thing')]

test('handleChat: agent permissions, caps.tools=false, vision, effort, temperature, headers', async () => {
  const up = captureUpstream()
  try {
    const agents = cleanAgentsSetting({ custom: [{ id: 'ro', name: '唯讀', prompt: '只讀不寫', temperature: 0.2, effort: 'high', permissions: { groups: { docs_write: 'deny', mcp: 'deny' } } }] })
    const ro = listAgents(agents, 'zh-TW').find((a) => a.id === 'ro')
    const cfg = (over = {}) => async () => ({ agent: ro, toolPolicy: cleanToolPolicy({}), caps: { vision: false, tools: true, reasoning: true, effort: '' }, ...over })
    // 1) 權限過濾＋Agent 系統提示＋溫度＋推理強度
    let res = await handleChat(chatRequest({ prompt: 'hi', temperature: 0.9 }), { CHAT_REASONING_EFFORT: 'low' }, { resolveProvider: provider, resolveTools: allTools, resolveChatConfig: cfg() })
    assert.equal(res.status, 200)
    await res.text()
    let b = up.bodies.at(-1)
    assert.deepEqual(b.tools.map((t) => t.function.name), ['web__search', 'docs__read'])
    assert.equal(b.temperature, 0.2)
    assert.equal(b.reasoning_effort, 'high')
    assert.match(b.messages[0].content, /【目前角色：🤖 唯讀】只讀不寫/)
    assert.deepEqual(JSON.parse(decodeURIComponent(res.headers.get('x-tool-policies'))), { web__search: 'auto', docs__read: 'auto' })
    assert.equal(res.headers.get('x-tool-max-rounds'), '8')
    // 前端送來的 __agentPrompt 被忽略
    res = await handleChat(chatRequest({ prompt: 'hi', __agentPrompt: 'INJECTED' }), {}, { resolveProvider: provider, resolveChatConfig: async () => ({ agent: null, caps: { vision: false, tools: true, reasoning: false, effort: 'high' } }) })
    await res.text()
    b = up.bodies.at(-1)
    assert.doesNotMatch(b.messages[0].content, /INJECTED/)
    assert.equal(b.reasoning_effort, undefined)
    // 2) 模型不支援工具 → 不送 tools；工具規則禁止 → 不送
    res = await handleChat(chatRequest({ prompt: 'hi' }), {}, { resolveProvider: provider, resolveTools: allTools, resolveChatConfig: cfg({ caps: { vision: false, tools: false, reasoning: true } }) })
    await res.text()
    assert.equal(up.bodies.at(-1).tools, undefined)
    res = await handleChat(chatRequest({ prompt: 'hi' }), {}, { resolveProvider: provider, resolveTools: allTools, resolveChatConfig: cfg({ toolPolicy: cleanToolPolicy({ mode: 'none' }) }) })
    await res.text()
    assert.equal(up.bodies.at(-1).tools, undefined)
    // 不平行 → parallel_tool_calls:false；回合上限
    res = await handleChat(chatRequest({ prompt: 'hi' }), {}, { resolveProvider: provider, resolveTools: allTools, resolveChatConfig: cfg({ toolPolicy: cleanToolPolicy({ parallel: false, max_rounds: 2 }) }) })
    await res.text()
    assert.equal(up.bodies.at(-1).parallel_tool_calls, false)
    const turns = [1, 2].map((i) => ({ content: '', tool_calls: [{ id: 'c' + i, name: 'web__search', arguments: '{}' }], results: [{ id: 'c' + i, content: 'r' }] }))
    res = await handleChat(chatRequest({ prompt: 'hi', tool_turns: turns }), {}, { resolveProvider: provider, resolveTools: allTools, resolveChatConfig: cfg({ toolPolicy: cleanToolPolicy({ max_rounds: 2 }) }) })
    await res.text()
    assert.equal(up.bodies.at(-1).tools, undefined)
    // 3) 圖片：不支援視覺 → 400；支援 → content parts；歷史只留 [圖片]
    const n = up.bodies.length
    res = await handleChat(chatRequest({ prompt: '這是什麼', images: [RED] }), {}, { resolveProvider: provider, resolveChatConfig: cfg() })
    assert.equal(res.status, 400)
    assert.match((await res.json()).error, /目前模型不支援圖片/)
    assert.equal(up.bodies.length, n)
    res = await handleChat(chatRequest({ prompt: '這是什麼', images: [RED], chat_history: [{ role: 'user', content: '前一張', image: 'x' }, { role: 'ai', content: '是貓' }] }), {},
      { resolveProvider: provider, resolveChatConfig: cfg({ caps: { vision: true, tools: true, reasoning: true } }) })
    assert.equal(res.status, 200)
    await res.text()
    b = up.bodies.at(-1)
    const last = b.messages.at(-1)
    assert.equal(last.role, 'user')
    assert.deepEqual(last.content, [{ type: 'text', text: '這是什麼' }, { type: 'image_url', image_url: { url: RED } }])
    assert.equal(b.messages[1].content, IMAGE_PLACEHOLDER + ' 前一張')
    // 沒有 resolveChatConfig：依名稱推測（m1 → 不支援視覺）
    res = await handleChat(chatRequest({ prompt: 'x', images: [RED] }), {}, { resolveProvider: provider })
    assert.equal(res.status, 400)
  } finally { up.restore() }
})

test('API: agents, tool policy, caps, discover metadata, probe, tools/call permission', async () => {
  const db = await makeDb()
  const env = { APP_PASSWORD: 'pw', AUTH_SECRET: 'test-secret-that-is-long-enough-123456', ENCRYPTION_KEY: Buffer.alloc(32, 3).toString('base64'), __db: db }
  const cookie = `__Host-session=${encodeURIComponent(await createSession(env, 1))}`
  const call = async (method, path, body) => {
    const res = await app.fetch(new Request('https://example.com' + path, {
      method, headers: { cookie, origin: 'https://example.com', 'content-type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body),
    }), env)
    return { status: res.status, data: await res.json() }
  }
  // Agent
  let r = await call('GET', '/api/agents?lang=zh-TW')
  assert.equal(r.status, 200)
  assert.equal(r.data.active_agent, 'none')
  assert.ok(r.data.agents.some((a) => a.id === 'pm' && a.name === '產品經理'))
  r = await call('PUT', '/api/agents', { custom: [{ id: 'nodocs', name: '不碰文件', permissions: { groups: { docs_read: 'deny', docs_write: 'deny' } } }], active_agent: 'nodocs' })
  assert.equal(r.data.active_agent, 'nodocs')
  assert.equal(r.data.agents.find((a) => a.id === 'nodocs').permissions.groups.docs_read, 'deny')
  // 被禁止的工具：/api/tools/call 拒絕（帶 agent_id 或使用 active_agent）
  r = await call('POST', '/api/tools/call', { name: 'docs__list', arguments: '{}', agent_id: 'nodocs' })
  assert.equal(r.status, 403)
  assert.match(r.data.error, /不允許/)
  r = await call('POST', '/api/tools/call', { name: 'docs__list', arguments: '{}' })
  assert.equal(r.status, 403)
  r = await call('POST', '/api/tools/call', { name: 'docs__list', arguments: '{}', agent_id: 'none' })
  assert.equal(r.status, 200)
  r = await call('POST', '/api/mcp/call', { name: 'mcpzz__x', agent_id: 'nodocs' })
  assert.equal(r.status, 404) // MCP 群組沒被禁止 → 交給 MCP（找不到伺服器）
  // 前端不能用 /api/settings 寫入未清理的權限：伺服器讀取時一律清理
  await putSettings(db, { agents: { custom: [{ id: 'evil', permissions: { groups: { docs_read: 'yolo' } } }] } })
  const cfg = await chatConfig(db, { agent_id: 'evil' }, env, { providerId: 'p', model: 'gpt-4o' })
  assert.equal(cfg.agent.permissions.groups.docs_read, 'auto')
  assert.equal(cfg.caps.vision, true)
  // 工具規則
  r = await call('GET', '/api/tool-policy')
  assert.equal(r.data.policy.mode, 'auto')
  assert.ok(r.data.tools.some((t) => t.name === 'docs__read' && t.group === 'docs_read'))
  r = await call('PUT', '/api/tool-policy', { mode: 'needed', max_rounds: 3, parallel: false, rule_text: '自訂', role_overrides: { docs__read: 'fetch' }, priority: ['docs__read'] })
  assert.equal(r.data.policy.max_rounds, 3)
  assert.equal(r.data.tools.find((t) => t.name === 'docs__read').role, 'fetch')
  assert.equal((await getSettings(db)).tool_policy.mode, 'needed')

  // 供應商＋模型能力
  const prov = (await call('POST', '/api/providers', { name: 'OR', base_url: 'https://openrouter.example.com/api/v1', api_key: 'sk-or-1', models: ['acme/text-only', 'acme/seer'] })).data.provider
  const orig = globalThis.fetch
  const upstream = []
  globalThis.fetch = async (url, init = {}) => {
    const u = String(url)
    if (u.endsWith('/models')) return Response.json({ data: [
      { id: 'acme/seer', name: 'Acme Seer', architecture: { input_modalities: ['text', 'image'] }, supported_parameters: ['tools', 'reasoning'] },
      { id: 'acme/text-only', architecture: { input_modalities: ['text'] }, supported_parameters: ['temperature'] },
      { id: 'acme/embed-1', architecture: { input_modalities: ['text'], output_modalities: ['embeddings'] } },
    ] })
    if (u.endsWith('/chat/completions')) {
      const body = JSON.parse(init.body)
      upstream.push(body)
      if (body.tools) return Response.json({ choices: [{ message: { content: null, tool_calls: [{ id: 'c', type: 'function', function: { name: 'get_magic_number', arguments: '{"seed":7}' } }] } }] })
      if (body.model === 'acme/text-only') return Response.json({ error: { message: 'This model does not support image input' } }, { status: 400 })
      return Response.json({ choices: [{ message: { content: 'Red.' } }] })
    }
    return orig(url, init)
  }
  try {
    r = await call('POST', `/api/providers/${prov.id}/discover`)
    assert.deepEqual(r.data.models, ['acme/seer', 'acme/text-only', 'acme/embed-1'])
    assert.equal(r.data.items[0].name, 'Acme Seer')
    assert.deepEqual(r.data.items[0].caps, { vision: true, tools: true, reasoning: true, source: 'meta' })
    assert.equal(r.data.items[2].embed, true)
    // 中繼資料能力已保存 → 模型選單顯示
    let g = (await call('GET', '/api/models/grouped')).data.groups.find((x) => x.provider.id === prov.id)
    assert.equal(g.models.find((m) => m.id === 'acme/seer').caps.vision, true)
    assert.equal(g.models.find((m) => m.id === 'acme/text-only').caps.vision, false)
    assert.equal(g.models.find((m) => m.id === 'acme/text-only').caps.tools, false)
    // 手動覆寫
    r = await call('PUT', `/api/providers/${prov.id}/models/caps`, { model_id: 'acme/text-only', tools: true, effort: 'low' })
    assert.equal(r.data.caps.tools, true)
    assert.equal(r.data.caps.effort, 'low')
    assert.equal(r.data.caps.source, 'manual')
    // 重新抓取不覆蓋手動設定
    await call('POST', `/api/providers/${prov.id}/discover`)
    g = (await call('GET', '/api/models/grouped')).data.groups.find((x) => x.provider.id === prov.id)
    assert.equal(g.models.find((m) => m.id === 'acme/text-only').caps.tools, true)
    // 測試視覺
    r = await call('POST', `/api/providers/${prov.id}/models/probe`, { model_id: 'acme/text-only', kind: 'vision' })
    assert.equal(r.data.supported, false)
    assert.equal(r.data.caps.vision, false)
    r = await call('POST', `/api/providers/${prov.id}/models/probe`, { model_id: 'acme/seer', kind: 'vision' })
    assert.equal(r.data.supported, true)
    assert.equal(r.data.caps.source, 'probe')
    assert.equal(upstream.at(-1).messages[0].content[1].type, 'image_url')
    assert.match(upstream.at(-1).messages[0].content[1].image_url.url, /^data:image\/png;base64,/)
    r = await call('POST', `/api/providers/${prov.id}/models/probe`, { model_id: 'acme/seer', kind: 'tools' })
    assert.equal(r.data.supported, true)
    // 供應商清單也帶能力
    const list = (await call('GET', '/api/providers')).data.providers.find((p) => p.id === prov.id)
    assert.equal(list.models.find((m) => m.model_id === 'acme/seer').caps.vision, true)
    // 重設
    r = await call('PUT', `/api/providers/${prov.id}/models/caps`, { model_id: 'acme/seer', reset: true })
    assert.equal(r.data.caps.source, 'heuristic')
  } finally { globalThis.fetch = orig }
})

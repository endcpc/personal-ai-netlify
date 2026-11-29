// 前端（jsdom）：供應商清單＋模型管理（抓取、篩選、勾選加入、能力徽章、測試視覺）、模型選單能力徽章、
// 不支援視覺時拒絕附加圖片、Agent 角色選單（繁中＋自訂）、Agent 權限（自動執行寫入工具、送 agent_id）、
// Agent／工具規則設定面板、設定面板拆分後各 pane 都能顯示。
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { JSDOM } from 'jsdom'
import { PGlite } from '@electric-sql/pglite'
import { pg_trgm } from '@electric-sql/pglite/contrib/pg_trgm'

import app from '../src/app.js'
import { createSession } from '../src/auth.js'
import { getSettings } from '../src/repo/entities.js'
import { BUILTIN_AGENTS } from '../src/agents.js'

const root = path.resolve(new URL('..', import.meta.url).pathname)
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8')
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
async function waitFor(fn, ms = 10000) {
  const end = Date.now() + ms
  while (Date.now() < end) { const v = await fn(); if (v) return v; await sleep(40) }
  throw new Error('timeout waiting for condition')
}
async function makeDb() {
  const pg = new PGlite({ extensions: { pg_trgm } })
  await pg.exec(read('db/migrations/0001_init.sql'))
  await pg.exec(read('db/migrations/0003_model_kinds.sql'))
  return {
    query: async (text, params = []) => (await pg.query(text, params)).rows,
    tx: (st) => pg.transaction(async (t) => { const out = []; for (const [q, p] of st) out.push((await t.query(q, p || [])).rows); return out }),
  }
}

test('prompts.js zh roles match server built-in agents (zh-TW)', () => {
  const src = read('public/assets/prompts.js')
  for (const b of BUILTIN_AGENTS) {
    assert.ok(src.includes(`{ id: '${b.id}', name: '${b.icon} ${b.name['zh-TW']}'`), `prompts.js 缺少 ${b.id}`)
    if (b.prompt['zh-TW']) assert.ok(src.includes(b.prompt['zh-TW']), `prompts.js 的 ${b.id} 提示與伺服器不同`)
  }
  // 原始檔與產物一致
  const html = read('src/web_decoded.html')
  const js = read('public/assets/app.js')
  for (const s of ['provider-list', 'mm-avail-list', 'data-mm-probe', 'pane-agents', 'pane-tool-rules', 'x-tool-policies', 'NO_VISION_MSG']) {
    assert.ok(html.includes(s), `web_decoded.html 缺少 ${s}`)
    assert.ok(js.includes(s), `app.js 缺少 ${s}（請跑 npm run build）`)
  }
})

test('frontend: provider list, model manager, caps, vision gate, agents & tool rules panes, agent permissions in chat', async () => {
  const db = await makeDb()
  const env = { APP_PASSWORD: 'pw', AUTH_SECRET: 'test-secret-that-is-long-enough-123456', ENCRYPTION_KEY: Buffer.alloc(32, 5).toString('base64'), __db: db }
  const cookie = `__Host-session=${encodeURIComponent(await createSession(env, 1))}`
  const serverCall = async (url, init = {}) => {
    const headers = new Headers(init.headers || {})
    headers.set('cookie', cookie)
    if (init.method && init.method !== 'GET') headers.set('origin', 'https://example.com')
    return app.fetch(new Request(new URL(url, 'https://example.com/'), { method: init.method || 'GET', headers, body: init.body }), env)
  }
  const api = async (method, url, body) => (await serverCall(url, { method, headers: { 'content-type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) })).json()
  const pid = (await api('POST', '/api/providers', { name: '自建', base_url: 'https://llm.example.com/v1', models: ['vis-model', 'plain-model'] })).provider.id
  await api('PUT', `/api/providers/${pid}/models/caps`, { model_id: 'vis-model', vision: true })
  await api('PUT', '/api/agents', { custom: [{ id: 'scribe', name: '書記', icon: '📝', prompt: '你負責整理筆記。', permissions: { groups: { docs_write: 'auto', mcp: 'deny' } } }] })

  const upstream = []
  const browserChat = []
  const toolCall = (id, name, args) => `data: ${JSON.stringify({ choices: [{ index: 0, delta: { tool_calls: [{ index: 0, id, type: 'function', function: { name, arguments: JSON.stringify(args) } }] }, finish_reason: 'tool_calls' }] })}\n\ndata: [DONE]\n\n`
  const originalFetch = globalThis.fetch
  globalThis.fetch = async (url, init = {}) => {
    const u = String(url)
    if (u.endsWith('/models')) {
      return Response.json({ data: [
        { id: 'vis-model' }, { id: 'plain-model' },
        { id: 'acme/seer-2', name: 'Acme Seer 2', architecture: { input_modalities: ['text', 'image'] }, supported_parameters: ['tools'] },
        { id: 'acme/text-1', architecture: { input_modalities: ['text'] }, supported_parameters: ['tools'] },
        { id: 'text-embedding-3-small' },
      ] })
    }
    const body = JSON.parse(init.body)
    upstream.push(body)
    if (body.stream === false) {
      if (Array.isArray(body.messages?.[0]?.content)) return Response.json({ choices: [{ message: { content: 'red' } }] })
      return Response.json({ choices: [{ message: { content: '{"memories":[]}' } }] })
    }
    const toolMsgs = (body.messages || []).filter((m) => m.role === 'tool').length
    const sse = toolMsgs === 0 ? toolCall('c1', 'docs__save', { title: '會議紀錄', content: '決議：下週上線。' })
      : 'data: {"choices":[{"delta":{"content":"已存好。"}}]}\n\ndata: [DONE]\n\n'
    return new Response(sse, { headers: { 'content-type': 'text/event-stream' } })
  }

  const dom = new JSDOM('<!DOCTYPE html><html lang="zh-TW"><body><div id="app"></div></body></html>', { url: 'https://example.com/', runScripts: 'outside-only', pretendToBeVisual: true })
  const w = dom.window
  const errors = []
  try {
    w.fetch = async (input, init = {}) => {
      const url = typeof input === 'string' ? input : input.url
      if (String(url).includes('/api/chat')) browserChat.push(JSON.parse(init.body))
      const res = await serverCall(url, init)
      return new Response(await res.arrayBuffer(), { status: res.status, headers: res.headers })
    }
    Object.assign(w, {
      TextDecoder, TextEncoder, ReadableStream, TA_GEO: {}, scrollTo: () => {}, confirm: () => true,
      matchMedia: () => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} }),
      marked: { parse: (t) => String(t), setOptions() {}, use() {}, Renderer: function () {} },
    })
    w.addEventListener('error', (e) => errors.push(e.message))
    w.HTMLElement.prototype.scrollIntoView = function () {}
    w.HTMLElement.prototype.scrollTo = function () {}
    w.localStorage.setItem('ta_lang', 'zh-TW')
    for (const f of ['i18n/zh-TW.js', 'i18n.js', 'app.js', 'prompts.js']) {
      if (fs.existsSync(path.join(root, 'public/assets', f))) w.eval(read('public/assets/' + f))
    }
    w.document.dispatchEvent(new w.Event('DOMContentLoaded'))
    w.dispatchEvent(new w.Event('load'))
    const $ = (id) => w.document.getElementById(id)
    const click = (el) => el.dispatchEvent(new w.MouseEvent('click', { bubbles: true }))
    const change = (el, v) => { if (v !== undefined) el.value = v; el.dispatchEvent(new w.Event('change', { bubbles: true })) }

    // 1) 模型選單顯示能力徽章
    const visOpt = await waitFor(() => w.document.querySelector(`[data-model="${pid}|vis-model"]`))
    assert.match(visOpt.textContent, /👁 視覺/)
    assert.doesNotMatch(w.document.querySelector(`[data-model="${pid}|plain-model"]`).textContent, /👁/)

    // 2) 角色選單：伺服器的 Agent 清單（繁中內建＋自訂）與「管理 Agent…」
    const roleSel = await waitFor(() => { const s = $('tap-role-select'); return s && [...s.options].some((o) => o.value === 'scribe') ? s : null })
    const roleTexts = [...roleSel.options].map((o) => o.textContent)
    assert.ok(roleTexts.includes('💬 通用助理'))
    assert.ok(roleTexts.includes('🧭 產品經理'))
    assert.ok(roleTexts.includes('📝 書記'))
    assert.ok([...roleSel.options].some((o) => o.value === '__manage'))

    // 3) 不支援視覺的模型：附加圖片被拒並提示
    click(w.document.querySelector(`[data-model="${pid}|plain-model"]`))
    const drop = new w.Event('drop', { bubbles: true, cancelable: true })
    Object.defineProperty(drop, 'dataTransfer', { value: { files: [new w.File(['x'], 'cat.png', { type: 'image/png' })] } })
    w.document.querySelector('.capsule-box').dispatchEvent(drop)
    await waitFor(() => $('vision-notice') && /目前模型不支援圖片，請改選有 👁 的模型/.test($('vision-notice').textContent))
    assert.equal($('attached-badge').classList.contains('active'), false)

    // 4) 選 Agent（書記）→ 記到伺服器；送出：帶 agent_id，寫入工具依權限自動執行（不顯示允許卡）
    change(roleSel, 'scribe')
    await waitFor(async () => (await getSettings(db)).active_agent === 'scribe')
    click(w.document.querySelector(`[data-model="${pid}|vis-model"]`))
    $('prompt-input').value = '幫我把會議決議存成筆記'
    $('prompt-input').dispatchEvent(new w.Event('input', { bubbles: true }))
    $('send-btn').click()
    await waitFor(async () => (await db.query(`SELECT count(*)::int n FROM documents WHERE title = '會議紀錄'`))[0].n === 1)
    assert.equal(w.document.querySelectorAll('.mcp-confirm').length, 0)
    await waitFor(() => [...w.document.querySelectorAll('.doc-tool-line')].some((el) => /會議紀錄/.test(el.textContent)))
    assert.equal(browserChat[0].agent_id, 'scribe')
    assert.doesNotMatch(browserChat[0].custom_prompt || '', /你負責整理筆記/) // 系統提示由伺服器注入，不由前端送
    const first = upstream.find((b) => b.stream !== false)
    assert.match(first.messages[0].content, /【目前角色：📝 書記】你負責整理筆記。/)
    await waitFor(() => upstream.filter((b) => b.stream !== false).length === 2)

    // 5) 設定：各 pane 都能開啟
    $('open-settings-btn').click()
    for (const pane of ['pane-providers', 'pane-agents', 'pane-search', 'pane-mcp', 'pane-kb', 'pane-tool-rules']) {
      w.document.querySelector(`[data-pane="${pane}"]`).click()
      assert.ok($(pane).classList.contains('active'), pane)
    }
    assert.ok($('pane-search').contains($('ws-card')) && $('pane-search').contains($('web-tools-card')))
    assert.ok($('pane-mcp').contains($('mcp-card')))
    assert.ok($('pane-kb').contains($('embed-card')) && $('pane-kb').contains($('kw-card')) && $('pane-kb').contains($('doc-tools-card')))
    assert.equal($('pane-providers').contains($('ws-card')), false)

    // 6) 工具規則
    w.document.querySelector('[data-pane="pane-tool-rules"]').click()
    await waitFor(() => w.document.querySelector('#tp-tools [data-tp-role="docs__read"]'))
    assert.equal($('tp-rule').value, '') // 只有文件工具：沒有需要的選工具規則
    change($('tp-mode'), 'needed')
    $('tp-max-rounds').value = '4'
    change(w.document.querySelector('#tp-tools [data-tp-role="docs__read"]'), 'fetch')
    click(w.document.querySelector('#tp-tools [data-tp-move="docs__search"][data-dir="-1"]'))
    $('tp-save-btn').click()
    await waitFor(async () => (await getSettings(db)).tool_policy?.mode === 'needed')
    const tp = (await getSettings(db)).tool_policy
    assert.equal(tp.max_rounds, 4)
    assert.equal(tp.rule_text, '') // 與預設相同 → 自動產生
    assert.equal(tp.role_overrides.docs__read, 'fetch')
    assert.equal(tp.priority[0], 'docs__search')
    // 分類覆寫後，預設規則改為「用 docs__read 讀取」，畫面同步顯示
    await waitFor(() => /用 docs__read 讀取/.test($('tp-rule').value))

    // 7) Agent 面板：新增自訂 Agent、設定權限
    w.document.querySelector('[data-pane="pane-agents"]').click()
    await waitFor(() => w.document.querySelector('#agent-list [data-agent-id="scribe"]'))
    assert.ok(w.document.querySelector('#agent-list [data-agent-id="translator"]'))
    $('agent-new-btn').click()
    await waitFor(() => !$('agent-editor').hidden && /自訂 Agent/.test($('agent-editor-title').textContent))
    $('agent-name').value = '保守助理'
    $('agent-prompt').value = '不要上網。'
    w.document.querySelector('#agent-perms [data-perm-group="web"]').value = 'deny'
    $('agent-save-btn').click()
    await waitFor(async () => ((await getSettings(db)).agents?.custom || []).some((a) => a.name === '保守助理' && a.permissions?.groups?.web === 'deny'))
    await waitFor(() => [...roleSel.options].some((o) => o.textContent === '🤖 保守助理'))
    // 內建角色修改後可還原
    click(w.document.querySelector('#agent-list [data-agent-id="teacher"]'))
    await waitFor(() => /老師/.test($('agent-editor-title').textContent))
    $('agent-prompt').value = '用台語解釋。'
    $('agent-save-btn').click()
    await waitFor(async () => (await getSettings(db)).agents?.overrides?.teacher?.prompt === '用台語解釋。')
    $('agent-reset-btn').click()
    await waitFor(async () => !(await getSettings(db)).agents?.overrides?.teacher)

    // 8) 供應商面板：清單 → 詳細 → 抓取模型、篩選、勾選加入、能力徽章、測試視覺
    w.document.querySelector('[data-pane="pane-providers"]').click()
    const card = await waitFor(() => w.document.querySelector(`#provider-list [data-provider-id="${pid}"]`))
    assert.match(card.textContent, /2 個聊天模型/)
    click(card)
    assert.equal($('provider-detail').hidden, false)
    await waitFor(() => w.document.querySelector('#mm-added [data-mm-row="vis-model"]'))
    $('provider-models-btn').click()
    await waitFor(() => !$('mm-available').hidden && w.document.querySelectorAll('#mm-avail-list .mm-row').length === 5)
    change($('mm-cap-filter'), 'vision')
    await waitFor(() => w.document.querySelectorAll('#mm-avail-list .mm-row').length === 1)
    assert.match($('mm-avail-list').textContent, /Acme Seer 2/)
    change($('mm-cap-filter'), '')
    $('mm-filter').value = 'acme'
    $('mm-filter').dispatchEvent(new w.Event('input', { bubbles: true }))
    await waitFor(() => w.document.querySelectorAll('#mm-avail-list .mm-row').length === 2)
    const cb = w.document.querySelector('#mm-avail-list [data-mm-check="acme/seer-2"]')
    cb.checked = true
    change(cb)
    $('mm-add-selected').click()
    await waitFor(async () => (await db.query(`SELECT count(*)::int n FROM provider_models WHERE provider_id = $1 AND model_id = 'acme/seer-2' AND kind = 'chat'`, [pid]))[0].n === 1)
    // 加入後清單仍保留抓取結果，並顯示「已加入聊天」
    await waitFor(() => /已加入聊天/.test($('mm-avail-list').textContent))
    // 中繼資料能力：acme/seer-2 支援視覺
    await waitFor(() => w.document.querySelector('#mm-added [data-mm-row="acme/seer-2"] .cap-badge.on[data-cap="vision"]'))
    // 加入嵌入
    change($('mm-state-filter'), 'new')
    $('mm-filter').value = 'embedding'
    $('mm-filter').dispatchEvent(new w.Event('input', { bubbles: true }))
    const embBtn = await waitFor(() => w.document.querySelector('#mm-avail-list [data-mm-add="embed"][data-model-id="text-embedding-3-small"]'))
    click(embBtn)
    await waitFor(async () => (await db.query(`SELECT count(*)::int n FROM provider_models WHERE provider_id = $1 AND kind = 'embed'`, [pid]))[0].n === 1)
    // 手動切換能力：plain-model 標成不支援工具
    click(await waitFor(() => w.document.querySelector('#mm-added [data-cap="tools"][data-model-id="plain-model"]')))
    await waitFor(async () => (await getSettings(db)).model_caps?.[`${pid}::plain-model`]?.tools === false)
    // 測試視覺
    click(w.document.querySelector('#mm-added [data-mm-probe="vision"][data-model-id="plain-model"]'))
    await waitFor(() => /plain-model：支援視覺/.test($('provider-status').textContent))
    assert.equal((await getSettings(db)).model_caps[`${pid}::plain-model`].vision, true)
    assert.equal((await getSettings(db)).model_caps[`${pid}::plain-model`].source, 'probe')
    // 顯示名稱
    const nameInput = w.document.querySelector('#mm-added [data-mm-name="vis-model"]')
    change(nameInput, '看圖模型')
    await waitFor(async () => (await db.query(`SELECT display_name FROM provider_models WHERE provider_id = $1 AND model_id = 'vis-model'`, [pid]))[0].display_name === '看圖模型')
    await waitFor(() => /看圖模型/.test(w.document.querySelector(`[data-model="${pid}|vis-model"]`).textContent))

    assert.deepEqual(errors, [])
  } finally {
    await sleep(600)
    globalThis.fetch = originalFetch
    w.close()
  }
})

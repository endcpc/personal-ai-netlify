// 工具用途分類：讀網頁／搜尋／執行程式碼的標記與選工具規則，避免拿沙盒抓網頁
import test from 'node:test'
import assert from 'node:assert/strict'
import { tagToolDescriptions, toolChoiceRule, toolRole } from '../src/tool_roles.js'
import { handleChat } from '../src/chat.js'

const fn = (name, description) => ({ type: 'function', function: { name, description, parameters: { type: 'object', properties: {} } } })
const sandbox = fn('mcpa1__run_code', '[E2B] Execute python code in a secure sandbox. Can also download files from URLs.')
const fetcher = fn('mcpb2__fetch', '[Fetch] Fetches a URL from the internet and extracts its contents as markdown.')
const doc = fn('docs__read', '讀取文件全文')

test('toolRole classifies by tool name first, then description', () => {
  assert.equal(toolRole(sandbox.function.name, sandbox.function.description), 'code')
  assert.equal(toolRole(fetcher.function.name, fetcher.function.description), 'fetch')
  assert.equal(toolRole('web__search', ''), 'search')
  assert.equal(toolRole('docs__read', ''), 'docs')
  assert.equal(toolRole('mcpc3__firecrawl_scrape', ''), 'fetch')
  assert.equal(toolRole('mcpd4__get_weather', 'Weather for a city'), '')
})

test('tagToolDescriptions prefixes role tags once, keeps name/parameters', () => {
  const out = tagToolDescriptions([sandbox, fetcher, doc])
  assert.match(out[0].function.description, /^【用途：執行程式碼，不要用來抓網頁或搜尋】/)
  assert.match(out[1].function.description, /^【用途：讀取網頁】/)
  assert.equal(out[2].function.description, '讀取文件全文')
  assert.equal(out[0].function.name, 'mcpa1__run_code')
  assert.deepEqual(tagToolDescriptions(out), out)
})

test('toolChoiceRule names fetch tool and forbids sandbox for web', () => {
  const rule = toolChoiceRule([sandbox, fetcher, fn('web__search', '搜尋網路')])
  assert.match(rule, /mcpb2__fetch 讀取/)
  assert.match(rule, /mcpa1__run_code 是執行程式碼的沙盒/)
  assert.match(rule, /不要用它抓網頁或搜尋/)
  assert.equal(toolChoiceRule([doc]), '')
})

test('handleChat sends tagged tools and the choice rule in the system prompt', async () => {
  const sent = []
  const orig = globalThis.fetch
  globalThis.fetch = async (url, init) => {
    sent.push(JSON.parse(init.body))
    return new Response('data: {"choices":[{"delta":{"content":"ok"}}]}\n\ndata: [DONE]\n\n', { headers: { 'Content-Type': 'text/event-stream' } })
  }
  try {
    const req = new Request('http://x/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: [{ role: 'user', content: '讀 https://example.com' }] }) })
    const res = await handleChat(req, {}, {
      resolveProvider: async () => ({ baseUrl: 'https://llm.example.com/v1', apiKey: 'k', model: 'm' }),
      resolveTools: async () => [sandbox, fetcher],
    })
    await res.text()
  } finally { globalThis.fetch = orig }
  const b = sent[0]
  assert.ok(b, 'upstream called')
  assert.match(b.tools[1].function.description, /^【用途：讀取網頁】/)
  const sys = b.messages.find((m) => m.role === 'system').content
  assert.match(sys, /mcpb2__fetch 讀取/)
})

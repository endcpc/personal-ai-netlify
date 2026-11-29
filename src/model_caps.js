// 模型能力（視覺／工具／推理）偵測與保存。
//
// 預設：每個聊天模型都假設支援工具呼叫與推理參數；「視覺」（影像輸入）必須逐一判斷。
// 來源優先順序（高 → 低）：
//   manual    使用者在面板手動切換
//   probe     「測試視覺」「測試工具」實際送出測試請求的結果
//   meta      供應商 /models 回傳的中繼資料（OpenRouter architecture.input_modalities、supported_parameters…）
//   heuristic 依模型名稱推測
// 保存在 settings 的 model_caps：{ "<provider_id>::<model_id>": {vision, tools, reasoning, effort?, source, checked_at} }
// effort：每個模型的推理強度 off|low|medium|high；空字串＝沿用環境變數 CHAT_REASONING_EFFORT。
import { OWNER } from './repo/providers.js'
import { getSettings, putSettings } from './repo/entities.js'

export const MODEL_CAPS_SETTING = 'model_caps'
export const EFFORTS = ['off', 'low', 'medium', 'high']
const MAX_ENTRIES = 1500
const RANK = { heuristic: 0, meta: 1, probe: 2, manual: 3 }

export const capKey = (providerId, modelId) => `${String(providerId || '')}::${String(modelId || '')}`.slice(0, 300)

// ── 名稱推測 ─────────────────────────────────────────
// 已知支援影像輸入的模型家族（名稱不分大小寫；provider/ 前綴會先去掉再比對一次）
const VISION_RE = new RegExp([
  'vision', '(^|[-_/.:])vl([-_/.:]|$)', '-vl-', 'qwen[\\d.]*-?vl', 'qvq', 'qwen2\\.5-omni', 'qwen3-omni', 'omni',
  'gpt-4o', 'gpt-4\\.1', 'gpt-4\\.5', 'gpt-4-turbo', 'gpt-5', 'chatgpt-4o', '(^|[^a-z0-9])o1(?!-mini)', '(^|[^a-z0-9])o3', '(^|[^a-z0-9])o4',
  'claude-3', 'claude-(sonnet|opus|haiku)-[4-9]', 'claude-[4-9]', 'claude-(sonnet|opus|haiku)',
  'gemini', 'gemma-?3(?!n?-?1b)', 'gemma3',
  'glm-4v', 'glm-4\\.[15]v', 'glm-4\\.5v', 'glm-4\\.6v', 'cogvlm',
  'llava', 'bakllava', 'pixtral', 'mistral-small-3\\.[12]', 'mistral-medium-3', 'magistral-medium',
  'llama-?3\\.2-?\\d+b-?vision', 'llama-?4', 'llama4',
  'grok-[\\d.]*-?vision', 'grok-4', 'grok-2-vision',
  'minicpm-?v', 'internvl', 'kimi-vl', 'kimi-k2\\.5', 'moondream', 'phi-?3\\.5-vision', 'phi-?4-multimodal',
  'step-1v', 'step-1o', 'yi-vision', 'deepseek-vl', 'janus', 'molmo', 'idefics', 'paligemma', 'smolvlm', 'ernie-4\\.5-vl', 'doubao.*vision', 'seed.*vl',
].join('|'), 'i')
// 明確不支援影像的（優先於上面）：嵌入、語音、純文字小模型等
const NO_VISION_RE = /(embed|embedding|whisper|tts|audio-only|transcribe|rerank|moderation|guard|dall-?e|imagen|flux|stable-diffusion|sdxl|gpt-4o-mini-tts|gpt-4o-(mini-)?transcribe|gpt-4o-(mini-)?audio|realtime|o1-mini|o3-mini|gpt-5-codex-mini|codestral|devstral)/i
const NO_TOOLS_RE = /(embed|whisper|tts|rerank|moderation|dall-?e|imagen|flux|stable-diffusion|sdxl|o1-mini|o1-preview|gemma-?2|gemma-?3n?-?1b|deepseek-reasoner-old)/i
const REASONING_HINT_RE = /(^|[^a-z])(o1|o3|o4|r1|qwq|qvq|thinking|reasoner|reasoning|gpt-5|grok-[34]|grok-3-mini|deepseek-r|magistral|kimi-k2-thinking|glm-4\.[56]|claude-(sonnet|opus)-4|claude-3-7|gemini-2\.5|gemini-3|gpt-oss|qwen3)/i

/** 依名稱推測能力；工具與推理預設 true，視覺依家族名單。 */
export function capsFromName(modelId) {
  const raw = String(modelId || '').toLowerCase()
  const bare = raw.includes('/') ? raw.slice(raw.lastIndexOf('/') + 1) : raw
  const noVision = NO_VISION_RE.test(bare)
  const vision = !noVision && (VISION_RE.test(bare) || VISION_RE.test(raw))
  return {
    vision,
    tools: !NO_TOOLS_RE.test(bare),
    reasoning: true,
    reasoning_hint: REASONING_HINT_RE.test(bare),
    source: 'heuristic',
  }
}

const lower = (v) => String(v == null ? '' : v).toLowerCase()
function listOf(v) {
  if (Array.isArray(v)) return v.map(lower)
  if (typeof v === 'string') return v.split(/[,+\s]|->/).map(lower).filter(Boolean)
  return []
}

/**
 * 從供應商 /models 回傳的一筆資料取出能力（盡量通用）：
 *   OpenRouter：architecture.input_modalities ["text","image"]、architecture.modality "text+image->text"、supported_parameters ["tools","reasoning",…]
 *   Gemini（OpenAI 相容／原生）：supportedGenerationMethods、inputModalities
 *   其他：modalities / input_modalities / capabilities {vision, function_calling, tool_use, reasoning} / features ["vision","tools"]
 * 回傳 {vision?, tools?, reasoning?}；沒有資訊的欄位不出現。
 */
export function capsFromMeta(row) {
  if (!row || typeof row !== 'object') return {}
  const out = {}
  const arch = row.architecture && typeof row.architecture === 'object' ? row.architecture : {}
  const inputs = [
    ...listOf(arch.input_modalities), ...listOf(row.input_modalities), ...listOf(row.inputModalities),
    ...listOf(row.modalities && typeof row.modalities === 'object' && !Array.isArray(row.modalities) ? row.modalities.input : row.modalities),
  ]
  if (typeof arch.modality === 'string' && arch.modality.includes('->')) inputs.push(...listOf(arch.modality.split('->')[0]))
  if (inputs.length) out.vision = inputs.some((m) => m === 'image' || m === 'images' || m === 'vision' || m === 'video')
  const caps = row.capabilities && typeof row.capabilities === 'object' ? row.capabilities : null
  const feats = [...listOf(row.features), ...(Array.isArray(row.capabilities) ? listOf(row.capabilities) : [])]
  const flag = (...names) => {
    for (const n of names) {
      if (caps && !Array.isArray(caps) && typeof caps[n] === 'boolean') return caps[n]
      if (typeof row[n] === 'boolean') return row[n]
    }
    return undefined
  }
  const v = flag('vision', 'supports_vision', 'image_input', 'supports_image_input')
  if (v !== undefined) out.vision = v
  else if (feats.length && out.vision === undefined && feats.some((f) => f === 'vision' || f === 'image' || f === 'image_input')) out.vision = true
  const params = listOf(row.supported_parameters)
  if (params.length) {
    out.tools = params.includes('tools') || params.includes('tool_choice') || params.includes('functions')
    if (params.includes('reasoning') || params.includes('include_reasoning') || params.includes('reasoning_effort')) out.reasoning = true
  }
  const t = flag('function_calling', 'tool_use', 'tools', 'supports_tools', 'supports_function_calling', 'tool_calling')
  if (t !== undefined) out.tools = t
  else if (feats.some((f) => f === 'tools' || f === 'function_calling' || f === 'tool_use')) out.tools = true
  const r = flag('reasoning', 'supports_reasoning', 'thinking')
  if (r !== undefined) out.reasoning = r
  else if (feats.some((f) => f === 'reasoning' || f === 'thinking')) out.reasoning = true
  return out
}

/** 一筆 /models 資料 → 偵測結果（名稱推測為底，中繼資料覆蓋）。 */
export function detectCaps(modelId, row) {
  const base = capsFromName(modelId)
  const meta = capsFromMeta(row)
  const has = Object.keys(meta).length > 0
  return {
    vision: meta.vision !== undefined ? meta.vision : base.vision,
    tools: meta.tools !== undefined ? meta.tools : base.tools,
    reasoning: meta.reasoning !== undefined ? meta.reasoning : base.reasoning,
    source: has ? 'meta' : 'heuristic',
  }
}

/** 是否像嵌入模型（抓取模型時預設歸到「嵌入」）。 */
export function looksLikeEmbedding(modelId, row) {
  const id = lower(modelId)
  if (/(embed|embedding|bge-|e5-|gte-|nomic-embed|text-similarity|jina-embeddings|voyage-)/.test(id)) return true
  const arch = row && row.architecture
  const outs = arch ? listOf(arch.output_modalities) : []
  return outs.includes('embeddings') || outs.includes('embedding') || lower(row && row.type) === 'embedding' || lower(row && row.object) === 'embedding'
}

function cleanEntry(v) {
  if (!v || typeof v !== 'object') return null
  const out = {}
  for (const k of ['vision', 'tools', 'reasoning']) if (typeof v[k] === 'boolean') out[k] = v[k]
  if (typeof v.effort === 'string' && (v.effort === '' || EFFORTS.includes(v.effort))) out.effort = v.effort
  out.source = RANK[v.source] !== undefined ? v.source : 'manual'
  if (v.checked_at) out.checked_at = String(v.checked_at).slice(0, 40)
  if (v.probe && typeof v.probe === 'object') {
    out.probe = {}
    for (const k of ['vision', 'tools']) if (typeof v.probe[k] === 'string') out.probe[k] = v.probe[k].slice(0, 300)
  }
  return out
}

export function cleanCapsMap(map) {
  const out = {}
  if (!map || typeof map !== 'object' || Array.isArray(map)) return out
  for (const [k, v] of Object.entries(map).slice(0, MAX_ENTRIES)) {
    if (typeof k !== 'string' || !k.includes('::') || k.length > 300) continue
    const e = cleanEntry(v)
    if (e) out[k] = e
  }
  return out
}

/** 合併：保存的值（手動／測試／中繼）覆蓋名稱推測。回傳 {vision, tools, reasoning, effort, source}。 */
export function effectiveCaps(stored, modelId) {
  const base = capsFromName(modelId)
  const s = stored && typeof stored === 'object' ? stored : {}
  return {
    vision: typeof s.vision === 'boolean' ? s.vision : base.vision,
    tools: typeof s.tools === 'boolean' ? s.tools : base.tools,
    reasoning: typeof s.reasoning === 'boolean' ? s.reasoning : base.reasoning,
    effort: typeof s.effort === 'string' ? s.effort : '',
    source: s.source || 'heuristic',
    ...(s.checked_at ? { checked_at: s.checked_at } : {}),
  }
}

export async function getCapsMap(db, ownerId = OWNER) {
  if (!db) return {}
  const s = await getSettings(db, ownerId)
  return cleanCapsMap(s[MODEL_CAPS_SETTING])
}

/** 寫入一個模型的能力。lower 來源不會蓋掉 higher 來源（例如抓取模型時的 meta 不覆蓋手動設定），force 時一律覆蓋。 */
export async function setModelCaps(db, providerId, modelId, patch, { force = false } = {}, ownerId = OWNER) {
  const map = await getCapsMap(db, ownerId)
  const key = capKey(providerId, modelId)
  if (patch && patch.reset) {
    delete map[key]
  } else {
    const prev = map[key] || {}
    const src = RANK[patch.source] !== undefined ? patch.source : 'manual'
    const next = { ...prev }
    const canOverwrite = force || (RANK[src] >= (RANK[prev.source] ?? -1))
    for (const k of ['vision', 'tools', 'reasoning']) {
      if (typeof patch[k] !== 'boolean') continue
      if (canOverwrite || typeof prev[k] !== 'boolean') next[k] = patch[k]
    }
    if (typeof patch.effort === 'string' && (patch.effort === '' || EFFORTS.includes(patch.effort))) next.effort = patch.effort
    if (canOverwrite) next.source = src
    if (patch.probe) next.probe = { ...(prev.probe || {}), ...patch.probe }
    next.checked_at = new Date().toISOString()
    map[key] = cleanEntry(next)
  }
  const keys = Object.keys(map)
  if (keys.length > MAX_ENTRIES) for (const k of keys.slice(0, keys.length - MAX_ENTRIES)) delete map[k]
  await putSettings(db, { [MODEL_CAPS_SETTING]: Object.keys(map).length ? map : null }, ownerId)
  return effectiveCaps(map[key], modelId)
}

/** 抓取模型時一次寫入多筆中繼資料能力（不覆蓋 probe／manual）。 */
export async function rememberMetaCaps(db, providerId, items, ownerId = OWNER) {
  const withMeta = (items || []).filter((x) => x && x.caps && x.caps.source === 'meta')
  if (!db || !withMeta.length) return
  const map = await getCapsMap(db, ownerId)
  let changed = false
  for (const it of withMeta.slice(0, 500)) {
    const key = capKey(providerId, it.id)
    const prev = map[key]
    if (prev && RANK[prev.source] > RANK.meta) continue
    const next = { vision: it.caps.vision, tools: it.caps.tools, reasoning: it.caps.reasoning, source: 'meta', checked_at: new Date().toISOString() }
    if (prev && typeof prev.effort === 'string') next.effort = prev.effort
    if (!prev || prev.vision !== next.vision || prev.tools !== next.tools || prev.reasoning !== next.reasoning) { map[key] = next; changed = true }
  }
  if (changed) {
    const keys = Object.keys(map)
    if (keys.length > MAX_ENTRIES) for (const k of keys.slice(0, keys.length - MAX_ENTRIES)) delete map[k]
    await putSettings(db, { [MODEL_CAPS_SETTING]: map }, ownerId)
  }
}

/** 推理強度：模型能力 reasoning=false → 不送；agentEffort > 模型 effort > 環境變數。回傳 'low'|'medium'|'high'|''。 */
export function reasoningEffort(caps, env = {}, agentEffort = '') {
  if (caps && caps.reasoning === false) return ''
  const pick = [agentEffort, caps && caps.effort].find((v) => typeof v === 'string' && v !== '')
  if (pick === 'off') return ''
  if (pick && ['low', 'medium', 'high'].includes(pick)) return pick
  const e = String((env && env.CHAT_REASONING_EFFORT) || '').trim().toLowerCase()
  return ['low', 'medium', 'high'].includes(e) ? e : ''
}

// ── 測試（probe）────────────────────────────────────
// 32×32 紅色方塊 PNG（data URL）；用來問模型「這是什麼顏色」。
export const RED_PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAIAAAD8GO2jAAAAKklEQVR4nGN4JiJCU8QwasGoBaMWjFowasGoBaMWjFowasGoBaMWDBULAFQIOD1LfNORAAAAAElFTkSuQmCC'

/** 判斷模型回答是否說出紅色。 */
export function namesRed(text) {
  return /(red|紅|红|rojo|vermell|rouge|rot\b|rosso|vermelho|赤)/i.test(String(text || ''))
}

/** 判斷上游錯誤是否表示「不支援影像」。 */
export function imageUnsupportedError(detail) {
  return /(image|vision|multimodal|multi-modal|content type|image_url|modalit|圖片|图片|影像)/i.test(String(detail || ''))
}

export function visionProbeBody(model) {
  return {
    model,
    stream: false,
    temperature: 0,
    max_tokens: 300,
    messages: [{
      role: 'user',
      content: [
        { type: 'text', text: 'What is the single dominant colour of this image? Answer with one English word.' },
        { type: 'image_url', image_url: { url: RED_PNG } },
      ],
    }],
  }
}

export function toolsProbeBody(model) {
  return {
    model,
    stream: false,
    temperature: 0,
    max_tokens: 300,
    messages: [{ role: 'user', content: 'Call the get_magic_number tool now with {"seed": 7}. Do not answer in text.' }],
    tools: [{
      type: 'function',
      function: {
        name: 'get_magic_number',
        description: 'Returns a magic number for the given seed.',
        parameters: { type: 'object', properties: { seed: { type: 'integer' } }, required: ['seed'] },
      },
    }],
    tool_choice: 'auto',
  }
}

/** 解讀 probe 回應。回傳 {supported:boolean|null, detail} ；null＝無法判斷（例如網路錯誤、額度、401）。 */
export function interpretProbe(kind, status, data, detail = '') {
  if (status >= 200 && status < 300) {
    const msg = data && data.choices && data.choices[0] && data.choices[0].message
    if (kind === 'tools') {
      const calls = msg && Array.isArray(msg.tool_calls) ? msg.tool_calls : []
      const ok = calls.some((c) => c && c.function && c.function.name === 'get_magic_number')
      return { supported: ok, detail: ok ? '模型回傳了工具呼叫' : '模型沒有呼叫工具（可能不支援，或只是選擇不呼叫）' }
    }
    const text = (msg && (msg.content || msg.reasoning_content || msg.reasoning)) || ''
    const content = Array.isArray(text) ? text.map((p) => (p && p.text) || '').join(' ') : String(text)
    if (namesRed(content)) return { supported: true, detail: `回答：${content.slice(0, 80)}` }
    return { supported: false, detail: `模型沒有認出圖片顏色（回答：${content.slice(0, 80) || '空白'}）` }
  }
  if (status === 401 || status === 403 || status === 429 || status === 402 || status >= 500) {
    return { supported: null, detail: `供應商回傳 HTTP ${status}${detail ? `：${String(detail).slice(0, 160)}` : ''}` }
  }
  // 400／404／422：多半是不支援這種輸入
  if (kind === 'vision') return { supported: imageUnsupportedError(detail) || status === 400 || status === 422 ? false : null, detail: `HTTP ${status}${detail ? `：${String(detail).slice(0, 160)}` : ''}` }
  return { supported: /tool|function/i.test(detail) || status === 400 || status === 422 ? false : null, detail: `HTTP ${status}${detail ? `：${String(detail).slice(0, 160)}` : ''}` }
}

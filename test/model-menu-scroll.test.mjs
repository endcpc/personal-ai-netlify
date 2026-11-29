import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'fs'

// 模型過多時選單必須可捲動，否則超出畫面的模型無法選擇
test('model menu is height-limited and scrollable', () => {
  const css = fs.readFileSync(new URL('../public/assets/app.css', import.meta.url), 'utf8')
  const m = css.match(/\.model-menu\s*\{([^}]*)\}/)
  assert.ok(m, '.model-menu rule exists')
  assert.match(m[1], /max-height:\s*calc\(100d?vh/)
  assert.match(m[1], /overflow-y:\s*auto/)
})

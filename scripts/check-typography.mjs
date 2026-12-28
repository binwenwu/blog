import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

import postcss from 'postcss'
import tailwindcss from 'tailwindcss'

// Tailwind 可能在插件未加载时正常退出，需检查实际生成的声明。
const from = 'src/app/globals.css'
const { root } = await postcss([tailwindcss('./tailwind.config.ts')]).process(
  await readFile(from, 'utf8'),
  { from },
)

function check(selector, property, value) {
  let found = false
  root.walkDecls(property, decl => {
    if (decl.parent.selector?.startsWith(selector) && decl.value === value) {
      found = true
    }
  })
  assert.ok(found, `缺少正文样式 ${selector} { ${property}: ${value} }`)
}

check('.prose :where(h2)', 'font-size', '1.5em')
check('.prose :where(ul)', 'list-style-type', 'disc')
check('.prose :where(ol)', 'list-style-type', 'decimal')
check('.prose :where(pre)', 'overflow-x', 'auto')
check('.dark\\:prose-invert', '--tw-prose-body', 'var(--tw-prose-invert-body)')
check('article.prose table', 'overflow-x', 'auto')

// Usage: node tools/theme.cjs /path/to/desktop [--write]
const fs = require('node:fs')
const path = require('node:path')
const app = process.argv[2]
if (!app) throw new Error('Pass the MVP Orbit desktop repository path')
const source = fs.readFileSync(path.join(app, 'frontend/src/styles/tokens.css'), 'utf8')
const file = path.join(__dirname, '../assets/theme.css')
const current = fs.readFileSync(file, 'utf8')

// Import only the solid colours already used by the site. Keep layout and motion local.
const changes = []
const next = current.replace(/(:root(?:\[data-theme="light"\])?\s*\{)([^}]+)\}/g,
  (block, start, body) => {
    const selector = start.split('{')[0].trim()
    const sourceBlock = source.split(selector + ' {')[1]?.split('}')[0]
    if (!sourceBlock) throw new Error('Missing theme ' + selector)
    const colours = new Map([...sourceBlock.matchAll(/(--color-[\w-]+):\s*(#[\da-f]{6});/gi)]
      .map(([, key, value]) => [key, value]))
    const updated = body.replace(/(--color-[\w-]+): (#[\da-f]{6});/gi, (line, key, value) => {
      if (!colours.has(key)) throw new Error('Missing solid colour ' + key)
      const colour = colours.get(key)
      if (colour !== value) changes.push([selector, key, value, colour])
      return key + ': ' + colour + ';'
    })
    return start + updated + '}'
  })
if (changes.length) {
  console.table(changes)
  if (process.argv.includes('--write')) fs.writeFileSync(file, next)
  else process.exitCode = 1
} else console.log('Orbit colours match the desktop themes.')

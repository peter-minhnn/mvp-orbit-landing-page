// Stamp the pages with a version of their assets, so browsers never mix cached and new files.
// Run after changing CSS, JavaScript, screenshots, clips or posters. --check only compares.
const {createHash} = require('node:crypto')
const {readFileSync, readdirSync, writeFileSync} = require('node:fs')
const {join} = require('node:path')
const root = join(__dirname, '..')
const list = (dir, type) => readdirSync(join(root, dir)).filter(name => type.test(name)).sort().map(name => dir + '/' + name)
const files = [
  'assets/theme.css', 'assets/site.css', 'assets/i18n.js', 'assets/site.js', 'assets/scroll.js',
  ...list('assets/screens', /\.png$/), ...list('assets/clips', /\.mp4$/), ...list('assets/client', /\.jpg$/)
]
const hash = createHash('sha256')
for (const file of files) hash.update(file).update(readFileSync(join(root, file)))
const version = hash.digest('hex').slice(0, 8)
const stamped = new Set(files)
let stale = false
for (const page of ['index.html', 'privacy.html', 'terms.html']) {
  const html = readFileSync(join(root, page), 'utf8')
  const next = html.replace(/((?:src|href|poster)=")(assets\/[^"?]+)(?:\?v=\w+)?"/g,
    (text, start, file) => stamped.has(file) ? `${start}${file}?v=${version}"` : text)
  if (next === html) continue
  stale = true
  if (!process.argv.includes('--check')) writeFileSync(join(root, page), next)
}
console.log(version)
if (stale && process.argv.includes('--check')) {
  console.error('The pages carry an old version. Run node tools/version.cjs')
  process.exitCode = 1
}

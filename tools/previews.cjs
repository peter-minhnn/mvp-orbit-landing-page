// Run from the website root with Playwright available. Uses local assets only.
const { chromium } = require('playwright')
const { pathToFileURL } = require('node:url')
const { resolve } = require('node:path')
const cards = [
  ['share.jpg', 'Nhiều kho Git.<br>Một quyền kiểm soát.', 'review'],
  ['share-privacy.jpg', 'Quyền riêng tư<br>và dữ liệu', 'privacy'],
  ['share-terms.jpg', 'Điều khoản<br>dùng thử beta', 'workspace'],
  ['assets/client/orbit-demo-poster.jpg', '', 'review'],
  ['assets/client/orbit-demo-poster-light.jpg', '', 'review-light']
]

async function generate() {
  const browser = await chromium.launch({ executablePath: process.env.CHROME })
  try {
    for (const [path, title, shot] of cards) {
      if (process.argv.includes('--poster') && !path.includes('poster')) continue
      const movie = path.includes('poster')
      const page = await browser.newPage({
        viewport: { width: 1200, height: movie ? 675 : 630 },
        deviceScaleFactor: movie ? 1.6 : 1
      })
      const base = pathToFileURL(resolve('.')).href + '/'
      await page.goto(base + 'privacy.html')
      await page.setContent(`<!doctype html><html lang="vi" data-theme="${shot.endsWith('-light') ? 'light' : 'dark'}"><base href="${base}">
        <link rel="stylesheet" href="assets/theme.css">
        <style>
          body { margin:0; background:var(--color-bg-app); color:var(--color-text-primary); font: 600 35px var(--font-ui); letter-spacing:-.022em }
          div { display:flex; align-items:center; gap:15px; position:absolute; top:83px; left:65px }
          h1 { margin:0; font-size:44px; line-height:1.18; letter-spacing:-.032em; position:absolute; top:235px; left:65px; max-width:485px }
          section { position:absolute; top:70px; left:560px; width:900px; overflow:hidden; border-radius:16px; box-shadow:0 0 0 2px var(--color-border-strong),0 26px 78px #0005 }
          section img { display:block; width:100% }
          p { position:absolute; left:65px; bottom:80px; font: 26px var(--font-mono); letter-spacing:0; color:var(--color-accent) }
          /* The page puts its own play button over the video poster, so that one has no text. */
          .movie { background:radial-gradient(70% 90% at 50% 60%, color-mix(in srgb, var(--color-accent) 30%, transparent), transparent) var(--color-bg-app) }
          .movie section { left:90px; top:66px; width:1020px }
          svg { position:absolute; left:0; top:393px; color:var(--color-accent) }
        </style>
        <body class="${movie ? 'movie' : ''}">
        <section><img src="assets/screens/${shot}.png"></section>
        ${movie ? '' : `<div><img src="favicon.svg" width="62">MVP Orbit</div><h1>${title}</h1>`}
        ${movie ? '' : '<svg width="560" height="78" fill="none" stroke="currentColor" stroke-width="2"><path d="M0 52H272C363 52 338 10 416 10H560"/><circle cx="468" cy="10" r="7" fill="var(--color-bg-app)"/><path d="M0 10H186C245 10 231 52 272 52" stroke="var(--color-git-added)"/><circle cx="132" cy="10" r="7" fill="var(--color-bg-app)" stroke="var(--color-git-added)"/></svg>'}
        ${movie ? '' : '<p>mvporbit.dev</p>'}`)
      await page.evaluate(() => Promise.all([...document.images].map(image => image.decode())))
      await page.screenshot({path, quality:94})
      await page.close()
    }
  } finally {
    await browser.close()
  }
}
generate()

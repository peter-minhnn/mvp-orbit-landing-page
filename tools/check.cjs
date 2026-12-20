// Pass the local HTTP origin as the first argument.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const base = process.argv[2] || 'http://127.0.0.1:8112/'
const site = 'https://mvporbit.dev/'
async function check() {
  const browser = await chromium.launch({ executablePath: process.env.CHROME })
  try {
    const page = await browser.newPage({ reducedMotion: 'reduce' })
    page.setDefaultTimeout(5000)
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    page.on('response', r => { if (r.status() >= 400) errors.push(r.url()) })
    let starRequests = 0
    await page.route('https://api.github.com/repos/peter-minhnn/mvp-orbit-landing-page', route => {
      starRequests++
      return route.fulfill({json:{stargazers_count:0}, headers:{'Access-Control-Allow-Origin':'*'}})
    })
    const cards = new Set()
    for (const path of ['', 'privacy.html', 'terms.html']) {
      await page.goto(base + path)
      await page.waitForFunction(() => document.querySelector('.github span').textContent === '0')
      assert.equal(starRequests, 1)
      const info = await page.evaluate(() => {
        const meta = name => document.querySelector(`[property="${name}"],[name="${name}"]`).content
        const schema = JSON.parse(document.querySelector('[type="application/ld+json"]').textContent)
        return {
          urls: [schema.url, document.querySelector('[rel="canonical"]').href, meta('og:url')],
          titles: [document.title, meta('og:title'), meta('twitter:title')],
          descriptions: [meta('description'), meta('og:description'), meta('twitter:description')],
          images: [schema.primaryImageOfPage, meta('og:image'), meta('twitter:image')],
          broken: [...document.links].filter(a => a.hash && a.pathname === location.pathname && !document.getElementById(a.hash.slice(1))).map(a => a.href)
        }
      })
      assert.deepEqual(info.broken, [])
      assert.equal(await page.locator('h1').count(), 1)
      for (const group of [info.urls, info.titles, info.descriptions, info.images]) {
        assert(group[0] && new Set(group).size === 1)
      }
      assert.equal(info.urls[0], site + path)
      const image = info.images[0]
      cards.add(image)
      assert.deepEqual(await page.evaluate(async src => {
        const img = new Image()
        img.src = src
        await img.decode()
        return [img.width, img.height]
      }, image.replace(site, base)), [1200, 630])
      for (const width of [320, 390, 768, 820, 980, 1024, 1280, 1440]) {
        await page.setViewportSize({ width, height: 800 })
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path + width)
      }
      if (!path) await page.click('#theme')
      assert.equal(await page.locator('html').getAttribute('data-theme'), 'light')
    }
    assert.equal(cards.size, 3)
    await page.goto(base)
    for (const suffix of ['-light', '']) {
      for (const name of ['workspace', 'review', 'chat']) {
        await page.click('[data-view=' + name + ']')
        const expected = 'assets/screens/' + name + suffix + '.png'
        assert.equal(await page.locator('.display .shot').getAttribute('href'), expected)
        assert.equal(await page.locator('.display img').getAttribute('src'), expected)
      }
      await page.evaluate(async suffix => {
        for (const shot of document.querySelectorAll('.shot')) {
          const img = shot.querySelector('img')
          if (img.src.endsWith('-light.png') !== Boolean(suffix) || img.src !== shot.href) throw Error(img.src)
          const asset = new Image()
          asset.src = img.src
          await asset.decode().catch(() => { throw Error(img.src) })
          if (asset.naturalWidth < 2560) throw Error('Low resolution ' + img.src)
        }
      }, suffix)
      await page.click('#theme')
    }
    await page.click('.display .shot')
    await page.waitForSelector('dialog[open]')
    await page.click('dialog img')
    await page.keyboard.press('Escape')
    for (const step of await page.locator('.step button').all()) {
      await step.click()
      assert.equal(await page.locator('.tour img:visible').count(), 1)
    }
    await page.evaluate(() => Promise.all([...document.images].filter(i => i.getAttribute('src')).map(i => i.decode())))
    await page.click('button[type=submit]')
    assert.equal(await page.locator('[aria-invalid=true]').count(), 4)
    await page.click('details:first-of-type summary')
    assert.equal(await page.locator('details[open]').count(), 1)
    await page.setViewportSize({ width: 390, height: 844 })
    await page.click('#toggle')
    await page.click('nav a[href="#demo"]')
    assert.equal(await page.locator('nav').isVisible(), false)
    for (const width of [390, 1280]) {
      await page.setViewportSize({ width, height: 800 })
      await page.reload()
      for (const time of [32, 6, 15, 25, 38, 44, 52]) {
        await page.click(`[data-time="${time}"]`)
        await page.waitForFunction(time => {
          const v = document.querySelector('#demo video')
          return v.currentTime >= time && v.currentTime < time + 2 && v.readyState >= 2 && !v.paused
        }, time)
      }
      await page.locator('#demo video').evaluate(v => v.pause())
    }
    assert.equal(await page.locator('.beam:visible').count(), 0)
    await page.emulateMedia({reducedMotion:'no-preference'})
    await page.goto(base)
    await page.waitForFunction(() => document.querySelector('.beam')?.getAnimations().some(a => a.playState === 'running'))
    const display = page.locator('.display')
    await display.evaluate(el => Promise.all(el.getAnimations().map(a => a.finished)))
    const before = await display.boundingBox()
    await page.waitForFunction(() => document.querySelector('.beam').getAnimations()[0]?.effect.getComputedTiming().currentIteration > 0)
    await page.waitForFunction(() => document.querySelector('.display video')?.currentTime > .1)
    await page.click('#motion')
    await page.waitForFunction(() => document.querySelector('.display video').paused &&
      document.querySelector('.beam').getAnimations()[0].playState === 'paused')
    await page.click('#motion')
    await page.waitForFunction(() => !document.querySelector('.display video').paused)
    await page.locator('[data-view=review]').click()
    await page.locator('[data-view=review]').press('ArrowLeft')
    await page.waitForFunction(() => document.querySelector('.display img').src.includes('/chat'))
    assert.equal(await page.locator('.flow').getAttribute('data-stage'), 'chat')
    assert.equal(await page.locator('.beam').first().evaluate(el => el.getAnimations()[0].effect.getTiming().direction), 'reverse')
    // The latest choice must win even with unfinished image decodes.
    await page.evaluate(() => {
      for (const name of ['workspace','chat','review','workspace']) document.querySelector('[data-view=' + name + ']').click()
    })
    await page.waitForFunction(() => document.querySelector('.display img').src.includes('/workspace') &&
      !document.querySelector('.previous') && !document.querySelector('.switch').getAnimations({subtree:true}).length)
    const after = await display.boundingBox()
    assert.equal(before.height, after.height)
    assert.equal(before.width, after.width)
    for (const width of [1280, 390]) {
      await page.setViewportSize({width, height:800})
      await page.waitForFunction(() => {
        const tab = document.querySelector('.switch [aria-pressed=true]')
        const style = getComputedStyle(tab.parentElement, '::before')
        return new DOMMatrix(style.transform).m41 === tab.offsetLeft && parseFloat(style.width) === tab.offsetWidth
      })
    }
    await page.locator('[aria-controls=approval]').click()
    await page.waitForFunction(() => getComputedStyle(document.querySelector('#context')).height === '0px'
      && document.querySelector('#approval').offsetHeight > 0)
    await page.emulateMedia({reducedMotion:'reduce'})
    await page.waitForFunction(() => !document.querySelector('.shot video'))
    await page.locator('[data-view=chat]').click()
    assert.equal(await page.locator('.previous, .beam:visible').count(), 0)
    await page.emulateMedia({reducedMotion:'no-preference'})
    for (const width of [390, 1280]) {
      await page.setViewportSize({width, height:800})
      const question = page.locator('#faq summary').first()
      await question.evaluate(el => el.scrollIntoView({block:'center', behavior:'instant'}))
      const closed = await question.evaluate(el => el.parentElement.getBoundingClientRect().height)
      await question.press('Enter')
      await page.waitForFunction(() => document.querySelector('#faq .answer').getBoundingClientRect().height > 4)
      const delta = await question.evaluate(el => {
        const current = el.parentElement.getBoundingClientRect().height
        el.click()
        return Math.abs(current - el.parentElement.getBoundingClientRect().height)
      })
      assert(delta < 2, 'FAQ jumped on reversal')
      await page.waitForFunction(() => !document.querySelector('#faq details').open)
      assert.equal(await question.evaluate(el => el.parentElement.getBoundingClientRect().height), closed)
      await question.press('Space')
      await page.waitForFunction(() => document.querySelector('#faq details[open] .answer:not([data-moving])'))
      await question.press('Enter')
      await page.waitForFunction(() => !document.querySelector('#faq details').open)
    }
    // Each visible panel has its own silent clip, in both themes.
    async function expectClip(selector, name) {
      await page.locator(selector).evaluate(el => el.scrollIntoView({block:'center', behavior:'instant'}))
      await page.waitForFunction(({selector, name}) => {
        const clip = document.querySelector(selector + ' video:not(.previous)')
        return clip?.src.endsWith('/' + name + '.mp4') && clip.currentTime > 0 &&
          clip.muted && clip.playsInline && clip.loop && !clip.paused
      }, {selector, name})
    }
    for (const suffix of ['-light', '']) {
      for (const name of ['workspace','chat','review']) {
        await page.click('[data-view=' + name + ']')
        await expectClip('.display .shot', name + suffix)
      }
      await page.click('.display .shot')
      await page.waitForFunction(() => [...document.querySelectorAll('.shot video')].every(v => v.paused))
      await page.keyboard.press('Escape')
      for (const name of ['context','approval','chat','resume']) {
        await page.click('[aria-controls=' + name + ']')
        await expectClip('#' + name + ' .shot', (name === 'chat' ? 'tests' : name) + suffix)
        assert.equal(await page.locator('[inert] video').evaluateAll(list => list.every(v => v.paused)), true)
      }
      await expectClip('#providers .shot', 'terminal' + suffix)
      await expectClip('#privacy .shot', 'privacy' + suffix)
      await page.click('#theme')
    }
    await page.evaluate(() => scrollTo({top:0,behavior:'instant'}))
    await page.mouse.move(40, 110)
    await page.mouse.wheel(0, 120)
    await page.waitForFunction(() => window.scrollY >= 115)
    assert.deepEqual(errors, [])
    console.log('Passed metadata, previews, layout, theme, images, form validation, menu, chapters, scrolling, FAQ, stars, motion controls and all 18 clips')
  } finally {
    await browser.close()
  }
}
check()

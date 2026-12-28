// Pass the local HTTP origin as the first argument.
const playwright = require('playwright')
const { execFileSync } = require('node:child_process')
const assert = require('node:assert/strict')
const base = process.argv[2] || 'http://127.0.0.1:8112/'
// Safari and Orbit browser use WebKit. Pass webkit as the second argument to check it.
const engine = process.argv[3] || 'chromium'
const site = 'https://mvporbit.dev/'
async function check() {
  const version = '?v=' + execFileSync(process.execPath, [__dirname + '/version.cjs', '--check'], {encoding: 'utf8'}).trim()
  const browser = await playwright[engine].launch({ executablePath: process.env.CHROME })
  try {
    const page = await browser.newPage({ reducedMotion: 'reduce' })
    page.setDefaultTimeout(5000)
    const errors = []
    page.on('pageerror', e => errors.push(e.message))
    page.on('response', r => { if (r.status() >= 400) errors.push(r.url()) })
    // Python's test server can refuse a connection in a burst. Name the file instead of failing later.
    page.on('requestfailed', r => {
      if (/\.(js|css)$/.test(new URL(r.url()).pathname)) console.error('Not loaded:', r.url(), r.failure().errorText)
    })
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
    assert(await page.evaluate(async () => {
      await document.fonts.ready
      return [...document.fonts].filter(face => face.family.includes('Plus Jakarta Sans') && face.status === 'loaded').length === 2
    }))
    await page.click('[data-lang=en]')
    for (const path of ['terms.html', 'privacy.html', '']) {
      await page.goto(base + path)
      await page.evaluate(() => document.fonts.ready)
      assert.equal(await page.locator('html').getAttribute('lang'), 'en')
      assert(await page.evaluate(async () => {
        // WebKit loads the Vietnamese part of the font only once a page needs it.
        const [font, text] = ['450 16px "Plus Jakarta Sans"', 'Orbit tiếng Việt']
        return (await document.fonts.load(font, text)).length > 0 && document.fonts.check(font, text)
      }))
      assert.equal(await page.locator('[data-lang=en]').getAttribute('aria-pressed'), 'true')
      assert.equal(await page.locator('meta[property="og:title"]').getAttribute('content'), await page.title())
      assert.equal(await page.evaluate(() => JSON.parse(document.querySelector('[type="application/ld+json"]').textContent).inLanguage), 'en')
      assert(await page.evaluate(() => {
        const translated = (selector, prop, key) => [...document.querySelectorAll(selector)].every(el =>
          el[prop] && el[prop] === english[el.dataset[key]])
        return translated('[data-i18n]', 'textContent', 'i18n') &&
          translated('[data-label]', 'ariaLabel', 'label') && translated('[data-alt]', 'alt', 'alt')
      }))
      for (const width of [320, 390, 768, 1101, 1440]) {
        await page.setViewportSize({width, height: 800})
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path + ' EN ' + width)
      }
    }
    assert(await page.evaluate(() => [...document.querySelectorAll('.block, header, footer, .step, details')].every(el => {
      const css = getComputedStyle(el)
      return css.borderTopWidth === '0px' && css.borderBottomWidth === '0px' && css.animationName === 'none'
    })))
    assert.equal(await page.evaluate(() => ScrollTrigger.getAll().length), 0)
    await page.waitForFunction(() => document.querySelector('#demo track').readyState === 2)
    assert.equal(await page.locator('#demo track').evaluate(el => el.track.mode), 'showing')
    assert.equal(await page.locator('#demo track').evaluate(el => el.track.cues.length), 15)
    await page.click('[data-view=chat]')
    await page.check('[name=cli][value=Codex]')
    await page.click('button[type=submit]')
    assert.match(await page.textContent('#f-email-err'), /valid email/)
    await page.click('[data-lang=vi]')
    assert.equal(await page.locator('#demo track').evaluate(el => el.track.mode), 'disabled')
    assert(await page.isChecked('[name=cli][value=Codex]'))
    // "None yet" and a CLI exclude each other.
    await page.check('[name=cli][value=None]')
    assert.equal(await page.locator('[name=cli]:checked').count(), 1)
    await page.check('[name=cli][value=Grok]')
    assert.equal(await page.isChecked('[name=cli][value=None]'), false)
    assert.match(await page.textContent('.form__status'), /Còn 3/)
    assert.match(await page.textContent('#statement'), /Gửi một yêu cầu/)
    assert.equal(await page.locator('.display img').getAttribute('alt'), 'Chat với Codex trong MVP Orbit')
    assert.equal(await page.locator('html').getAttribute('lang'), 'vi')
    await page.goto(base)
    for (const suffix of ['-light', '']) {
      for (const name of ['workspace', 'review', 'chat', 'split']) {
        await page.click('[data-view=' + name + ']')
        const expected = 'assets/screens/' + name + suffix + '.png' + version
        assert.equal(await page.locator('.display .shot').getAttribute('href'), expected)
        assert.equal(await page.locator('.display img').getAttribute('src'), expected)
      }
      await page.evaluate(async suffix => {
        for (const crop of document.querySelectorAll('.crop')) {
          // A close-up fills its frame on every side.
          const [frame, img] = [crop, crop.querySelector('img')].map(el => el.getBoundingClientRect())
          if (img.left > frame.left + 1 || img.top > frame.top + 1 || img.right < frame.right - 1 || img.bottom < frame.bottom - 1) throw Error('Gap in ' + crop.href)
        }
        for (const crop of document.querySelectorAll('.crop')) {
          // The frame keeps its own shape, whatever the height of the picture.
          const [w, h] = getComputedStyle(crop).aspectRatio.split('/').map(Number)
          if (crop.offsetWidth && Math.abs(crop.offsetHeight - crop.offsetWidth * h / w) > 2) throw Error('Stretched ' + crop.href)
        }
        for (const shot of document.querySelectorAll('.shot')) {
          const img = shot.querySelector('img')
          if (new URL(img.src).pathname.endsWith('-light.png') !== Boolean(suffix) || img.src !== shot.href) throw Error(img.src)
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
    assert(await page.locator('dialog button').evaluate(el => el.offsetWidth === el.offsetHeight))
    await page.click('dialog img')
    await page.keyboard.press('Escape')
    assert.equal(await page.locator('.edge-card').count(), 4)
    assert.equal(await page.locator('.card').count(), 7)
    assert.equal(await page.locator('.clis li').count(), 4)
    // Interactive security tabs and Restricted/Trusted preview switch.
    await page.click('[data-trust-mode=trusted]')
    assert.equal(await page.locator('#sec-panel-trust').getAttribute('data-trust-state'), 'trusted')
    assert.match(await page.textContent('[data-trust-badge]'), /Trusted/)
    await page.click('[data-trust-mode=restricted]')
    assert.equal(await page.locator('#sec-panel-trust').getAttribute('data-trust-state'), 'restricted')
    await page.click('[data-sec=scanner]')
    assert.equal(await page.locator('#sec-panel-scanner').isVisible(), true)
    assert.equal(await page.locator('#sec-panel-trust').isVisible(), false)
    await page.locator('[data-sec=scanner]').press('ArrowRight')
    assert.equal(await page.locator('#sec-panel-runtime').isVisible(), true)
    await page.click('[data-sec=trust]')
    assert.equal(await page.locator('#sec-panel-trust').isVisible(), true)
    // A close-up opens the full screenshot.
    await page.click('.card .shot[href*=secrets]')
    assert.equal(await page.locator('dialog img').getAttribute('src'), await page.locator('.card .shot[href*=secrets]').evaluate(el => el.href))
    await page.keyboard.press('Escape')
    for (const tour of await page.locator('.tour').all()) {
      for (const step of await tour.locator('.step button').all()) {
        await step.click()
        assert.equal(await tour.locator('img:visible').count(), 1)
        // The open step and its screenshot stay inside the section.
        assert(await tour.evaluate(el => {
          const box = el.getBoundingClientRect()
          const shot = [...el.querySelectorAll('.shot')].find(s => !s.closest('[inert]')).getBoundingClientRect()
          return shot.top >= box.top - 1 && shot.bottom <= box.bottom + 1 && shot.left >= box.left - 1 && shot.right <= box.right + 1
        }))
      }
    }
    await page.evaluate(() => Promise.all([...document.images].filter(i => i.getAttribute('src')).map(i => {
      // In WebKit, decode() waits forever for a lazy image that is off screen.
      i.loading = 'eager'
      return i.decode()
    })))
    await page.click('button[type=submit]')
    assert.equal(await page.locator('.field[data-invalid] .field__error:visible').count(), 4)
    // A complete form passes the check and hands over to the email app.
    await page.fill('#f-email', 'beta@example.test')
    await page.check('[name=os][value="Windows x64"]')
    await page.check('[name=cli][value=Codex]')
    await page.check('[name=cli][value=Grok]')
    await page.check('[name=repos][value="2-3"]')
    assert.equal(await page.locator('.field[data-invalid]').count(), 0)
    assert.deepEqual(await page.evaluate(() => {
      const form = document.querySelector('.form')
      let handed
      addEventListener('submit', e => { handed = !e.defaultPrevented; e.preventDefault() }, {once: true})
      form.requestSubmit()
      return [handed, ...new FormData(form)].flat()
    }), [true, 'email', 'beta@example.test', 'os', 'Windows x64', 'cli', 'Codex', 'cli', 'Grok', 'repos', '2-3'])
    await page.click('#faq details:first-of-type summary')
    assert.equal(await page.locator('details[open]').count(), 1)
    await page.setViewportSize({ width: 390, height: 844 })
    // Stacked screenshots follow the copy and are not clipped by the panel.
    assert(await page.evaluate(() => [...document.querySelectorAll('.step > div:not([inert]) .step-body')].every(body => {
      const shot = body.querySelector('.shot').getBoundingClientRect()
      return shot.top >= body.querySelector('p').getBoundingClientRect().bottom && shot.bottom <= body.getBoundingClientRect().bottom
    })))
    await page.click('#toggle')
    await page.click('#menu a[href="#demo"]')
    assert.equal(await page.locator('#menu').isVisible(), false)
    for (const width of [390, 1280]) {
      await page.setViewportSize({ width, height: 800 })
      await page.reload()
      // The large button starts the video, then gives way to the browser's controls.
      assert.equal(await page.locator('#demo video').evaluate(v => v.controls), false)
      await page.click('.play')
      await page.waitForFunction(() => {
        const v = document.querySelector('#demo video')
        return !v.paused && v.controls && document.querySelector('.play').hidden
      })
      for (const time of [32, 6, 15, 25, 38, 44, 52]) {
        await page.click(`[data-time="${time}"]`)
        await page.waitForFunction(time => {
          const v = document.querySelector('#demo video')
          return v.currentTime >= time && v.currentTime < time + 2 && v.readyState >= 2 && !v.paused
        }, time)
      }
      await page.waitForFunction(() => Number(document.querySelector('[data-time="52"]').style.getPropertyValue('--played')) > 0 &&
        document.querySelector('[data-time="52"]').getAttribute('aria-current') === 'true' &&
        document.querySelector('[data-time="44"]').style.getPropertyValue('--played') === '1')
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
    assert.equal(await page.evaluate(() => ScrollTrigger.getAll().length), 0)
    await page.click('#motion')
    await page.waitForFunction(() => !document.querySelector('.display video').paused && ScrollTrigger.getAll().length > 0)
    assert(await page.evaluate(() => {
      document.querySelector('[data-view=chat]').click()
      return !!window.OrbitMotion && document.querySelector('.tab-highlight').getAnimations().length > 0
    }))
    await page.locator('[data-view=review]').click()
    await page.locator('[data-view=review]').press('ArrowLeft')
    await page.waitForFunction(() => document.querySelector('.display img').src.includes('/chat'))
    assert.equal(await page.locator('.flow').getAttribute('data-stage'), 'chat')
    assert.equal(await page.locator('.beam').first().evaluate(el => el.getAnimations()[0].effect.getTiming().direction), 'reverse')
    // The latest choice must win even with unfinished image decodes.
    await page.evaluate(() => {
      for (const name of ['workspace','chat','split','review','workspace']) document.querySelector('[data-view=' + name + ']').click()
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
        const style = getComputedStyle(tab.parentElement.querySelector('.tab-highlight'))
        return new DOMMatrix(style.transform).m41 === tab.offsetLeft && parseFloat(style.width) === tab.offsetWidth
      })
    }
    await page.locator('[aria-controls=approval]').click()
    await page.waitForFunction(() => getComputedStyle(document.querySelector('#context')).height === '0px'
      && document.querySelector('#approval').offsetHeight > 0)
    await page.emulateMedia({reducedMotion:'reduce'})
    await page.waitForFunction(() => !document.querySelector('.shot video') && !ScrollTrigger.getAll().length)
    assert.equal(await page.locator('#providers .shot').evaluate(el => getComputedStyle(el).transform), 'none')
    await page.locator('[data-view=chat]').click()
    assert.equal(await page.locator('.previous, .beam:visible').count(), 0)
    await page.emulateMedia({reducedMotion:'no-preference'})
    for (const width of [390, 1280]) {
      await page.setViewportSize({width, height:800})
      // Follow a reveal in both directions and wait for the scrub to settle.
      // The previous width can leave a start within the tolerance below, so time it afresh.
      await page.evaluate(() => { window.lastStart = null })
      await page.waitForFunction(() => {
        const shot = document.querySelector('#providers .shot')
        const trigger = ScrollTrigger.getAll().find(t => t.trigger === shot)
        // A refresh follows each layout change by 100 ms. Read the start once it holds.
        const last = window.lastStart
        if (!last || last.start !== trigger?.start) window.lastStart = {start: trigger?.start, time: performance.now()}
        return trigger && Math.abs(trigger.start - (shot.offsetTop - innerHeight)) < 32 &&
          last?.start === trigger.start && performance.now() - last.time > 300
      })
      for (const fraction of [.4, 1, .25]) {
        await page.evaluate(fraction => {
          const shot = document.querySelector('#providers .shot')
          const trigger = ScrollTrigger.getAll().find(t => t.trigger === shot)
          scrollTo({top: trigger.start + fraction * (trigger.end - trigger.start), behavior: 'instant'})
        }, fraction)
        await page.waitForFunction(fraction => {
          const shot = document.querySelector('#providers .shot')
          const trigger = ScrollTrigger.getAll().find(t => t.trigger === shot)
          const opacity = Number(getComputedStyle(shot).opacity)
          return Math.abs(trigger.animation.progress() - fraction) < .03 &&
            (fraction === 1 ? opacity === 1 : opacity > .72 && opacity < 1)
        }, fraction)
      }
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
        const [a, b] = [clip, clip?.parentElement.querySelector('img')].map(el => el?.getBoundingClientRect())
        // The clip covers its still exactly, also in a close-up.
        return clip && new URL(clip.src).pathname.endsWith('/' + name + '.mp4') && clip.currentTime > 0 && Math.abs(a.left - b.left) < 1 &&
          Math.abs(a.top - b.top) < 1 && Math.abs(a.width - b.width) < 1 && Math.abs(a.height - b.height) < 2 &&
          clip.muted && clip.playsInline && clip.loop && !clip.paused
      }, {selector, name})
    }
    for (const suffix of ['-light', '']) {
      for (const name of ['split','workspace','chat','review']) {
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
      // Close-ups are stills, so no clip may be requested for them.
      for (const selector of ['.card .shot', '#providers .shot', '#privacy .shot']) {
        await page.locator(selector).first().evaluate(el => el.scrollIntoView({block:'center', behavior:'instant'}))
        await page.waitForTimeout(120)
      }
      assert.equal(await page.locator('[data-still] video').count(), 0)
      await page.click('#theme')
    }
    // A wheel notch should produce a smaller, gradual movement, even after
    // toggling motion and crossing the mobile breakpoint several times.
    await page.evaluate(() => scrollTo({top:0,behavior:'instant'}))
    await page.mouse.move(40, 110)
    await page.evaluate(() => {
      window.wheelPositions = []
      window.recordWheel = () => wheelPositions.push(scrollY)
      addEventListener('scroll', recordWheel)
    })
    await page.mouse.wheel(0, 120)
    await page.waitForFunction(() => scrollY >= 81)
    const positions = await page.evaluate(() => {
      removeEventListener('scroll', recordWheel)
      return wheelPositions
    })
    assert(positions.length > 3 && positions[0] < 50)
    assert(positions.every((y, i) => y <= 83 && (!i || y >= positions[i - 1])))
    // Reverse while the page still has forward momentum.
    await page.mouse.wheel(0, 600)
    await page.waitForFunction(() => scrollY > 140)
    const reversal = await page.evaluate(() => {
      const y = scrollY
      window.dispatchEvent(new WheelEvent('wheel', {deltaY: -120, cancelable: true}))
      return y
    })
    await page.waitForFunction(y => scrollY < y - 79, reversal)
    await page.emulateMedia({reducedMotion: 'reduce'})
    await page.waitForFunction(() => !ScrollTrigger.getAll().length)
    const start = await page.evaluate(() => scrollY)
    await page.mouse.wheel(0, 120)
    await page.waitForFunction(y => scrollY >= y + 115, start)
    // Styles that arrive after the scripts must not stop the page's setup.
    await page.emulateMedia({reducedMotion: 'no-preference'})
    await page.route(/\.css/, async route => {
      await new Promise(resolve => setTimeout(resolve, 600))
      await route.continue()
    })
    for (const path of ['', 'privacy.html', 'terms.html']) {
      await page.goto(base + path)
      assert.equal(await page.locator('[data-lang=vi]').getAttribute('aria-pressed'), 'true')
      assert.match(await page.locator('meta[name=theme-color]').getAttribute('content'), /^#/)
    }
    assert.deepEqual(errors, [])
    console.log('Passed ' + engine + ': VI/EN, section styling, metadata, previews, layout, theme, images, form validation, menu, chapters, ScrollTrigger, Motion Mini, FAQ, stars, motion controls and all 16 clips')
  } finally {
    await browser.close()
  }
}
check()

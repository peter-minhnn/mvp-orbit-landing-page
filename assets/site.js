const root = document.documentElement
const theme = document.querySelector('#theme')
function screenPath(view) {
  const suffix = root.dataset.theme === 'light' ? '-light' : ''
  return 'assets/screens/' + view + suffix + '.png'
}
function syncTheme() {
  document.querySelector('.display .previous')?.remove()
  theme.setAttribute('aria-pressed', root.dataset.theme === 'light')
  for (const shot of document.querySelectorAll('.shot')) {
    const img = shot.querySelector('img')
    const view = img.getAttribute('src').split('/').pop().replace(/(-light)?\.png$/, '')
    const src = screenPath(view)
    if (src !== img.getAttribute('src')) shot.href = img.src = src
  }
  document.querySelector('meta[name="theme-color"]').content =
    getComputedStyle(root).getPropertyValue('--color-bg-app').trim()
}
syncTheme()
theme.onclick = () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light'
  try { localStorage.setItem('orbit.theme', root.dataset.theme) } catch {}
  syncTheme()
  syncMotion()
}

const menu = document.querySelector('#menu')
const toggle = document.querySelector('#toggle')
function showMenu(open) {
  menu.classList.toggle('open', open)
  toggle.setAttribute('aria-expanded', open)
}
toggle.onclick = () => showMenu(!menu.classList.contains('open'))
document.addEventListener('click', e => {
  if (!toggle.contains(e.target)) showMenu(false)
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    showMenu(false)
    toggle.focus()
  }
})

// Preserve native touch, trackpad and keyboard scrolling. Ease discrete wheel steps.
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
let frame = 0
let destination = 0
function stopScroll() {
  cancelAnimationFrame(frame)
  frame = 0
}
function smoothWheel(e) {
  if (!e.cancelable || e.ctrlKey || e.shiftKey || e.metaKey || e.deltaX ||
      document.querySelector('dialog[open]') || e.deltaMode === 2 ||
      (e.deltaMode === 0 && (Math.abs(e.deltaY) < 90 || !Number.isInteger(e.deltaY)))) {
    stopScroll()
    return
  }
  e.preventDefault()
  const delta = e.deltaY * (e.deltaMode === 1 ? 32 : 1)
  destination = Math.max(0, Math.min(root.scrollHeight - innerHeight, (frame ? destination : scrollY) + delta))
  if (frame) return
  let previous = performance.now()
  function tick(now) {
    const gap = destination - scrollY
    const factor = 1 - Math.exp(-Math.max(1, now - previous) / 65)
    previous = now
    const done = Math.abs(gap) < 8
    window.scrollTo({ top: done ? destination : scrollY + gap * factor, behavior: 'instant' })
    frame = done ? 0 : requestAnimationFrame(tick)
  }
  frame = requestAnimationFrame(tick)
}
function configureScroll() {
  stopScroll()
  window.removeEventListener('wheel', smoothWheel)
  if (!reduce.matches) window.addEventListener('wheel', smoothWheel, { passive: false })
}
configureScroll()
reduce.addEventListener('change', configureScroll)
for (const event of ['pointerdown', 'keydown', 'touchstart', 'resize']) {
  window.addEventListener(event, stopScroll, { passive: true })
}

async function showStars(link) {
  const key = 'orbit.stars.' + link.pathname
  const render = count => {
    link.querySelector('span').textContent = count < 1000 ? count :
      new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(count)
    link.title = 'mvp-orbit-landing-page · ' + count.toLocaleString('vi') + ' sao trên GitHub'
    link.setAttribute('aria-label', link.title)
  }
  try {
    const saved = JSON.parse(localStorage.getItem(key))
    if (Number.isSafeInteger(saved?.count) && saved.count >= 0) {
      render(saved.count)
      if (Date.now() - saved.time < 3600000) return
    }
  } catch { /* Storage may be disabled. */ }
  try {
    const response = await fetch('https://api.github.com/repos' + link.pathname, {
      credentials: 'omit', referrerPolicy: 'no-referrer'
    })
    if (!response.ok) return
    const {stargazers_count: count} = await response.json()
    if (!Number.isSafeInteger(count) || count < 0) return
    render(count)
    localStorage.setItem(key, JSON.stringify({count, time: Date.now()}))
  } catch { /* Keep the last known count, or a dash when offline. */ }
}
showStars(document.querySelector('.github'))

// Keep native summary keyboard handling. The browser must only hide the
// answer after its last frame, including when the user reverses mid-flight.
for (const item of document.querySelectorAll('details')) {
  const summary = item.querySelector('summary')
  const answer = document.createElement('div')
  answer.className = 'answer'
  while (summary.nextSibling) answer.append(summary.nextSibling)
  item.append(answer)
  let animation
  summary.addEventListener('click', event => {
    if (reduce.matches || !answer.animate) return
    event.preventDefault()
    const expand = !item.open || item.classList.contains('closing')
    const height = item.open ? answer.getBoundingClientRect().height : 0
    const opacity = item.open ? getComputedStyle(answer).opacity : 0
    animation?.cancel()
    item.open = true
    item.classList.toggle('closing', !expand)
    answer.toggleAttribute('data-moving', true)
    const css = getComputedStyle(item)
    const target = expand ? answer.getBoundingClientRect().height : 0
    animation = answer.animate([
      {height: height + 'px', opacity},
      {height: target + 'px', opacity: expand ? 1 : 0}
    ], {
      duration: parseFloat(css.getPropertyValue('--answer-time')),
      easing: css.getPropertyValue('--panel-ease').trim(),
      fill: 'both'
    })
    const current = animation
    current.onfinish = () => {
      if (animation !== current) return
      item.open = expand
      item.classList.remove('closing')
      answer.removeAttribute('data-moving')
      current.cancel()
      animation = null
    }
  })
  reduce.addEventListener('change', () => animation?.finish())
}

// Chat sends one task out. Workspace and Git diff bring both repos together.
const flow = document.querySelector('.flow')
const motionButton = document.querySelector('#motion')
const inView = new Set()
let paused = false
function traceRepos(view) {
  flow.dataset.stage = view
  const duration = parseFloat(getComputedStyle(flow).getPropertyValue('--flow-time'))
  for (const beam of flow.querySelectorAll('.beam')) {
    for (const motion of beam.getAnimations()) motion.cancel()
    if (reduce.matches) continue
    beam.animate([
      {strokeDashoffset: '.23', opacity: 0},
      {opacity: 1, offset: .18},
      {opacity: 1, offset: .82},
      {strokeDashoffset: '-1', opacity: 0}
    ], {duration, iterations: Infinity, easing: 'ease-in-out', direction: view === 'chat' ? 'reverse' : 'normal'})
  }
  syncMotion()
}

// The high-resolution image remains the layout anchor, fallback and zoom target.
function syncClip(shot, enabled) {
  let clip = shot.querySelector('video:not(.previous)')
  const src = shot.href.replace('/screens/', '/clips/').replace('.png', '.mp4')
    .replace(/chat(?=(-light)?\.mp4$)/, shot.dataset.clip || 'chat')
  if (clip && (clip.src !== src || reduce.matches)) {
    clip.pause()
    clip.remove()
    clip = null
  }
  if (!enabled || !inView.has(shot) || shot.closest('[inert]') || navigator.connection?.saveData) {
    clip?.pause()
    return
  }
  if (!clip) {
    clip = document.createElement('video')
    clip.setAttribute('aria-hidden', 'true')
    clip.muted = true
    clip.loop = true
    clip.playsInline = true
    clip.src = src
    clip.onplaying = () => clip.classList.add('playing')
    // Dissolve back to the still at the loop boundary.
    clip.ontimeupdate = () => {
      if (!clip.paused) clip.classList.toggle('playing', clip.duration - clip.currentTime > .56)
    }
    shot.append(clip)
  }
  if (clip.paused) clip.play().catch(() => clip.classList.remove('playing'))
}
function syncMotion() {
  if (!flow) return
  const active = !paused && !reduce.matches && !document.hidden && !dialog?.open
  for (const beam of flow.querySelectorAll('.beam')) {
    for (const animation of beam.getAnimations()) {
      if (active && inView.has(flow)) animation.play()
      else animation.pause()
    }
  }
  for (const shot of document.querySelectorAll('.shot')) syncClip(shot, active)
}

// The same moving highlight fits both a single row and wrapped video chapters.
function highlight(group, active, animate = true) {
  group.classList.toggle('move-tab', animate && group.classList.contains('has-tab'))
  group.classList.toggle('has-tab', Boolean(active))
  if (!active) return
  group.style.setProperty('--tab-x', active.offsetLeft + 'px')
  group.style.setProperty('--tab-y', active.offsetTop + 'px')
  group.style.setProperty('--tab-width', active.offsetWidth + 'px')
  group.style.setProperty('--tab-height', active.offsetHeight + 'px')
}
for (const group of document.querySelectorAll('.switch, .chapters')) {
  const position = () => highlight(group, group.querySelector('[aria-pressed=true], [aria-current=true]'), false)
  position()
  const observer = new ResizeObserver(position)
  observer.observe(group)
  for (const button of group.children) observer.observe(button)
}

const views = {
  workspace: ['Hai repo trong workspace demo-shop', 'Hai kho trong một workspace, mỗi kho giữ nguyên lịch sử Git.', 'Kho API', 'Kho web'],
  chat: ['Chat với Codex trong MVP Orbit', 'Gửi một yêu cầu để Codex sửa cả API và web.', 'Trả về locale', 'Hiển thị locale'],
  review: ['Diff của hai repo trong MVP Orbit', 'Xem lại bốn tệp thay đổi theo từng kho trước khi commit.', '2 tệp đã sửa', '2 tệp đã sửa']
}
const buttons = [...document.querySelectorAll('[data-view]')]
const display = document.querySelector('.display .shot')
let latestView = 0
async function chooseView(button) {
  if (button.getAttribute('aria-pressed') === 'true') return traceRepos(button.dataset.view)
  const request = ++latestView
  const view = button.dataset.view
  const src = screenPath(view)
  const img = display.querySelector('img')
  for (const b of buttons) b.setAttribute('aria-pressed', b === button)
  highlight(button.parentElement, button)
  traceRepos(view)
  const [alt, caption, api, web] = views[view]
  flow.querySelector('.api span').textContent = api
  flow.querySelector('.web span').textContent = web
  const statement = document.querySelector('#statement')
  statement.textContent = caption
  if (!reduce.matches) statement.animate([{ opacity: .35, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], 320)

  if (!reduce.matches && img.complete) {
    const next = new Image()
    next.src = src
    try { await next.decode() } catch { /* Let the regular image load below. */ }
    if (request !== latestView) return
    if (img.getAttribute('src') === screenPath(view)) return
    // Keep the old pixels until the new screenshot is ready, even on a slow link.
    if (!reduce.matches && img.naturalWidth && next.naturalWidth && src === screenPath(view)) {
      const previous = display.querySelector('video.playing:not(.previous)') || img.cloneNode()
      if (previous instanceof HTMLVideoElement) previous.pause()
      previous.alt = ''
      previous.className = 'previous'
      previous.removeAttribute('fetchpriority')
      previous.addEventListener('animationend', () => previous.remove())
      previous.addEventListener('animationcancel', () => previous.remove())
      display.querySelector('.previous')?.remove()
      display.append(previous)
    }
  }
  display.href = img.src = screenPath(view)
  syncMotion()
  img.alt = alt
  display.setAttribute('aria-label', 'Phóng to ảnh. ' + img.alt)
}
for (const [i, button] of buttons.entries()) {
  button.onclick = () => chooseView(button)
  button.onkeydown = e => {
    const delta = { ArrowLeft: -1, ArrowRight: 1 }[e.key]
    if (!delta) return
    e.preventDefault()
    const next = buttons[(i + delta + buttons.length) % buttons.length]
    next.focus({ preventScroll: true })
    chooseView(next)
  }
}

const steps = document.querySelectorAll('.step button')
function selectStep(step) {
  for (const button of steps) {
    const panel = document.getElementById(button.getAttribute('aria-controls'))
    panel.inert = button !== step
    button.setAttribute('aria-expanded', button === step)
  }
}
if (steps.length) {
  selectStep(steps[0])
  const tour = document.querySelector('.tour')
  // On mobile, closing the preceding panel can lift the new heading behind the sticky bar.
  tour.addEventListener('transitionend', event => {
    if (event.propertyName !== 'grid-template-rows' || event.target.inert) return
    const button = event.target.closest('.step').querySelector('button')
    if (button.getBoundingClientRect().top < 75 && event.target.getBoundingClientRect().bottom > 75) {
      button.scrollIntoView({ block: 'start' })
    }
  })
  for (const step of steps) step.onclick = () => {
    if (step.getAttribute('aria-expanded') === 'true') return
    tour.classList.add('ready')
    selectStep(step)
    syncMotion()
    if (reduce.matches && step.getBoundingClientRect().top < 75) step.scrollIntoView({ block: 'start' })
  }
}

const dialog = document.querySelector('dialog')
if (dialog?.showModal) {
  const full = dialog.querySelector('img')
  for (const shot of document.querySelectorAll('.shot')) {
    shot.onclick = e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return
      e.preventDefault()
      full.src = shot.href
      full.alt = shot.querySelector('img').alt
      full.classList.remove('zoom')
      dialog.showModal()
      syncMotion()
    }
  }
  full.onclick = () => {
    if (full.classList.toggle('zoom')) full.parentElement.scrollLeft = (full.width - full.parentElement.clientWidth) / 2
  }
  dialog.onclick = e => {
    if (e.target === dialog || e.target.closest('button')) dialog.close()
  }
}

if (flow) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) inView.add(entry.target)
      else inView.delete(entry.target)
    }
    syncMotion()
  })
  for (const target of document.querySelectorAll('.flow, .shot')) observer.observe(target)
  traceRepos(flow.dataset.stage)
  motionButton.onclick = () => {
    paused = !paused
    motionButton.title = paused ? 'Tiếp tục chuyển động' : 'Tạm dừng chuyển động'
    motionButton.setAttribute('aria-label', motionButton.title)
    motionButton.querySelector('path').setAttribute('d', paused ? 'M6 4l9 6-9 6Z' : 'M7 5v10m6-10v10')
    syncMotion()
  }
  reduce.addEventListener('change', () => {
    if (reduce.matches) display.querySelector('.previous')?.remove()
    traceRepos(flow.dataset.stage)
  })
  document.addEventListener('visibilitychange', syncMotion)
  dialog?.addEventListener('close', syncMotion)
}

const video = document.querySelector('#demo video')
const chapters = [...document.querySelectorAll('[data-time]')]
let requestedTime
let downloading = false
async function playChapter() {
  if (requestedTime == null || !video.readyState || downloading) return
  // On a static host without byte-range requests, a Blob is seekable.
  // Only fetch the whole file if a chapter was requested on such a host.
  const ranges = video.seekable
  const canSeek = ranges.length && ranges.end(ranges.length - 1) >= requestedTime
  if (!canSeek && video.currentSrc.startsWith('http')) {
    video.pause()
    downloading = true
    try {
      const response = await fetch(video.currentSrc, { cache: 'no-store' })
      if (!response.ok) throw new Error('Video unavailable')
      video.src = URL.createObjectURL(await response.blob())
      video.load()
    } catch {
      requestedTime = null
      video.focus()
    } finally {
      downloading = false
    }
    return
  }
  video.currentTime = requestedTime
  requestedTime = null
  video.play().catch(() => video.focus())
}
video?.addEventListener('loadedmetadata', playChapter)
for (const button of chapters) button.onclick = () => {
  requestedTime = Number(button.dataset.time)
  if (video.readyState) playChapter()
  else video.play().catch(() => video.focus())
}
video?.addEventListener('timeupdate', () => {
  const active = chapters.filter(b => video.currentTime >= Number(b.dataset.time)).pop()
  if (chapters.find(b => b.getAttribute('aria-current') === 'true') === active) return
  for (const b of chapters) b.setAttribute('aria-current', b === active)
  highlight(video.parentElement.querySelector('.chapters'), active)
})

function forms() {
  document.querySelectorAll('form.form').forEach(form => {
    form.noValidate = true;
    const status = form.querySelector('[data-form-status]');
    if (status && !status.hasAttribute('role') && !status.hasAttribute('aria-live')) status.setAttribute('role', 'status');
    const say = text => { if (status) status.textContent = text || ''; };
    const fields = [...form.elements].filter(el => el.matches('input, select, textarea') && !/^(hidden|submit|button|reset|image)$/.test(el.type));
    const errOf = el => {
      const ids = (el.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean);
      let err = ids.map(id => document.getElementById(id)).find(e => e && e.classList.contains('field__error'));
      if (!err) {
        err = document.createElement('p');
        err.className = 'field__error'; err.hidden = true;
        err.id = `${el.id || el.name || 'field'}-err-${Math.random().toString(36).slice(2, 7)}`;
        (el.closest('.field') || el.parentElement).append(err);
        el.setAttribute('aria-describedby', [...ids, err.id].join(' '));
      }
      // the written reason is kept once, the first time; an empty one stays empty, so a later failure shows the
      // browser's message of that moment, never the one an earlier failure left in the line
      if (!('text' in err.dataset)) err.dataset.text = err.textContent.trim();
      return err;
    };
    const check = el => {
      const ok = el.checkValidity();
      const err = errOf(el);
      if (ok) { el.removeAttribute('aria-invalid'); err.hidden = true; return true; }
      el.setAttribute('aria-invalid', 'true');
      err.textContent = err.dataset.text || el.dataset.error || el.validationMessage;
      err.hidden = false;
      return false;
    };
    fields.forEach(el => el.addEventListener(el.matches('select') ? 'change' : 'input', () => { if (el.getAttribute('aria-invalid') === 'true') check(el); }));
    form.addEventListener('submit', async e => {
      const bad = fields.filter(el => !check(el));
      if (bad.length) {
        e.preventDefault();
        say(form.dataset.fix ? form.dataset.fix.replace('{n}', bad.length) : bad.length === 1 ? '1 field to fix.' : `${bad.length} fields to fix.`);
        bad[0].focus();
        return;
      }
      say('');
      const endpoint = (form.dataset.endpoint || '').trim();
      if (!/^https?:\/\//.test(endpoint) && !endpoint.startsWith('/')) return;
      e.preventDefault();
      const button = form.querySelector('[type="submit"]');
      const wait = setTimeout(() => say(form.dataset.sending || 'Sending'), 300);
      if (button) { button.disabled = true; button.setAttribute('aria-busy', 'true'); }
      try {
        const res = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
        clearTimeout(wait); form.reset(); say(form.dataset.sent || 'Sent.');
      } catch {
        clearTimeout(wait); say(form.dataset.failed || 'Not sent: the connection failed. Your words are still here; try again.');
      } finally {
        if (button) { button.disabled = false; button.removeAttribute('aria-busy'); }
      }
    });
  });
}
forms()

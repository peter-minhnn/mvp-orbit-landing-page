const root = document.documentElement
const theme = document.querySelector('#theme')
// tools/version.cjs stamps this script. Screenshots, clips and posters share its version.
const version = new URL(document.currentScript.src).search
function screenPath(view) {
  const suffix = root.dataset.theme === 'light' ? '-light' : ''
  return 'assets/screens/' + view + suffix + '.png' + version
}
function syncTheme() {
  document.querySelector('.display .previous')?.remove()
  theme.setAttribute('aria-pressed', root.dataset.theme === 'light')
  for (const shot of document.querySelectorAll('.shot')) {
    const img = shot.querySelector('img')
    const view = img.getAttribute('src').split('/').pop().replace(/(-light)?\.png.*$/, '')
    const src = screenPath(view)
    if (src !== img.getAttribute('src')) shot.href = img.src = src
  }
  const movie = document.querySelector('#demo video')
  if (movie) movie.poster = 'assets/client/orbit-demo-poster' + (root.dataset.theme === 'light' ? '-light' : '') + '.jpg' + version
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

const reduce = matchMedia('(prefers-reduced-motion: reduce)')

// Mark the section crossing the reading area, regardless of input device.
const sections = new Map()
for (const link of menu.querySelectorAll('a')) {
  const section = document.querySelector(link.hash)
  if (section) sections.set(section, link)
}
const reading = new IntersectionObserver(entries => {
  for (const {target, isIntersecting} of entries) {
    const link = sections.get(target)
    if (isIntersecting) {
      menu.querySelector('[aria-current]')?.removeAttribute('aria-current')
      link.setAttribute('aria-current', 'location')
    } else link.removeAttribute('aria-current')
  }
}, {rootMargin: '-28% 0px -71% 0px'})
for (const section of sections.keys()) reading.observe(section)

async function showStars(link) {
  const key = 'orbit.stars.' + link.pathname
  let count
  const render = () => {
    if (count == null) {
      link.setAttribute('aria-label', localized('GitHub của trang giới thiệu MVP Orbit', 'MVP Orbit landing page on GitHub'))
      return
    }
    link.querySelector('span').textContent = count < 1000 ? count :
      new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(count)
    link.title = 'mvp-orbit-landing-page · ' + count.toLocaleString(root.lang) + localized(' sao trên GitHub', count === 1 ? ' GitHub star' : ' GitHub stars')
    link.setAttribute('aria-label', link.title)
  }
  document.addEventListener('orbit-language', render)
  try {
    const saved = JSON.parse(localStorage.getItem(key))
    if (Number.isSafeInteger(saved?.count) && saved.count >= 0) {
      count = saved.count
      render()
      if (Date.now() - saved.time < 3600000) return
    }
  } catch { /* Storage may be disabled. */ }
  try {
    const response = await fetch('https://api.github.com/repos' + link.pathname, {
      credentials: 'omit', referrerPolicy: 'no-referrer'
    })
    if (!response.ok) return
    const {stargazers_count} = await response.json()
    if (!Number.isSafeInteger(stargazers_count) || stargazers_count < 0) return
    count = stargazers_count
    render()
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

// Chats send work out. Workspace and Git diff bring both repos together.
const flow = document.querySelector('.flow')
const motionButton = document.querySelector('#motion')
const inView = new Set()
let paused = false
function traceRepos(view) {
  flow.dataset.stage = view
  const duration = parseFloat(getComputedStyle(flow).getPropertyValue('--flow-time')) || 2100
  for (const beam of flow.querySelectorAll('.beam')) {
    for (const motion of beam.getAnimations()) motion.cancel()
    if (reduce.matches) continue
    beam.animate([
      {strokeDashoffset: '.23', opacity: 0},
      {opacity: 1, offset: .18},
      {opacity: 1, offset: .82},
      {strokeDashoffset: '-1', opacity: 0}
    ], {duration, iterations: Infinity, easing: 'ease-in-out', direction: ['split', 'chat'].includes(view) ? 'reverse' : 'normal'})
  }
  syncMotion()
}

// The high-resolution image remains the layout anchor, fallback and zoom target.
function syncClip(shot, enabled) {
  let clip = shot.querySelector('video:not(.previous)')
  const src = shot.href.replace('/screens/', '/clips/').replace('.png', '.mp4')
    .replace(/chat(?=(-light)?\.mp4)/, shot.dataset.clip || 'chat')
  if (clip && (clip.src !== src || reduce.matches)) {
    clip.pause()
    clip.remove()
    clip = null
  }
  if (shot.hasAttribute('data-still')) return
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

// Motion Mini owns the short, user-initiated transitions. Keep their final
// state in the DOM so cancellation and missing scripts both settle immediately.
const interactions = new Map()
function transition(element, keyframes, duration) {
  interactions.get(element)?.cancel()
  if (reduce.matches || paused || !window.OrbitMotion) return
  const animation = OrbitMotion.animate(element, keyframes, {duration, ease: [.2, .8, .2, 1]})
  interactions.set(element, animation)
  animation.finished.finally(() => {
    if (interactions.get(element) === animation) interactions.delete(element)
  })
}
function finishInteractions() {
  for (const animation of interactions.values()) animation.complete()
  interactions.clear()
}
reduce.addEventListener('change', finishInteractions)

// Read the in-flight position before retargeting.
function highlight(group, active, animate = true) {
  const marker = group.querySelector('.tab-highlight')
  const move = animate && !reduce.matches && !paused
  const previous = move && marker.getBoundingClientRect()
  const groupBox = move && group.getBoundingClientRect()
  const {offsetLeft: x, offsetTop: y, offsetWidth: width, offsetHeight: height} = active
  if (!move) interactions.get(marker)?.cancel()
  const end = `translate(${x}px, ${y}px)`
  marker.style.width = width + 'px'
  marker.style.height = height + 'px'
  marker.style.transform = end
  if (!previous || !width || !height) return
  const origin = `translate(${previous.left - groupBox.left}px, ${previous.top - groupBox.top}px)`
  const size = `scale(${previous.width / width}, ${previous.height / height})`
  transition(marker, {transform: [origin + ' ' + size, end]}, .36)
}
for (const group of document.querySelectorAll('.switch')) {
  const marker = document.createElement('span')
  marker.className = 'tab-highlight'
  marker.setAttribute('aria-hidden', 'true')
  group.prepend(marker)
  const position = () => highlight(group, group.querySelector('[aria-pressed=true]'), false)
  position()
  const observer = new ResizeObserver(position)
  observer.observe(group)
  for (const button of group.querySelectorAll('button')) observer.observe(button)
}

const views = {
  vi: {
    split: ['Codex và Claude Code trong hai Chat cạnh nhau', 'Codex sửa API trong khi Claude Code cập nhật trang web.', 'Codex', 'Claude Code'],
    workspace: ['Hai repo trong workspace demo-shop', 'Hai kho trong một workspace, mỗi kho giữ nguyên lịch sử Git.', 'Kho API', 'Kho web'],
    chat: ['Chat với Codex trong MVP Orbit', 'Gửi một yêu cầu để Codex sửa cả API và web.', 'Trả về locale', 'Hiển thị locale'],
    review: ['Diff của hai repo trong MVP Orbit', 'Xem lại bốn tệp thay đổi theo từng kho trước khi commit.', '2 tệp đã sửa', '2 tệp đã sửa']
  },
  en: {
    split: ['Codex and Claude Code in two Chats side by side', 'Codex edits the API while Claude Code updates the web page.', 'Codex', 'Claude Code'],
    workspace: ['Two repos in the demo-shop workspace', 'Two repos in one workspace, each with its own Git history.', 'API repo', 'Web repo'],
    chat: ['Chat with Codex in MVP Orbit', 'Ask Codex to update the API and web repos in one request.', 'Return locale', 'Show locale'],
    review: ['Diffs for both repos in MVP Orbit', 'Review four changed files by repo before committing.', '2 files edited', '2 files edited']
  }
}
const buttons = [...document.querySelectorAll('[data-view]')]
const display = document.querySelector('.display .shot')
function labelShot(shot) {
  shot.setAttribute('aria-label', localized('Phóng to ảnh. ', 'Enlarge screenshot. ') + shot.querySelector('img').alt)
}
function describeView(view) {
  const [alt, caption, api, web] = views[root.lang][view]
  flow.querySelector('.api span').textContent = api
  flow.querySelector('.web span').textContent = web
  document.querySelector('#statement').textContent = caption
  display.querySelector('img').alt = alt
  labelShot(display)
}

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
  describeView(view)
  const statement = document.querySelector('#statement')
  transition(statement, {opacity: [.45, 1], transform: ['translateY(6px)', 'none']}, .32)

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

function selectStep(steps, step) {
  for (const button of steps) {
    const panel = document.getElementById(button.getAttribute('aria-controls'))
    panel.inert = button !== step
    button.setAttribute('aria-expanded', button === step)
  }
}
for (const tour of document.querySelectorAll('.tour')) {
  const steps = tour.querySelectorAll('.step button')
  selectStep(steps, steps[0])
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
    selectStep(steps, step)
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
      transition(dialog, {opacity: [.4, 1], transform: ['scale(.965)', 'none']}, .28)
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
  function labelMotion() {
    motionButton.title = paused ? localized('Tiếp tục chuyển động', 'Resume motion') : localized('Tạm dừng chuyển động', 'Pause motion')
    motionButton.setAttribute('aria-label', motionButton.title)
  }
  document.addEventListener('orbit-language', labelMotion)
  motionButton.onclick = () => {
    paused = !paused
    if (paused) finishInteractions()
    labelMotion()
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
// Each chapter fills while its part of the video plays.
video?.addEventListener('timeupdate', () => {
  const now = video.currentTime
  chapters.forEach((chapter, i) => {
    const start = i ? Number(chapter.dataset.time) : 0
    const end = Number(chapters[i + 1]?.dataset.time ?? video.duration)
    chapter.style.setProperty('--played', Math.min(1, Math.max(0, (now - start) / (end - start))))
    chapter.setAttribute('aria-current', now >= start && now < end)
  })
})
// The poster has one large button. The browser's controls follow once it plays.
if (video) {
  const play = document.querySelector('.play')
  video.controls = false
  play.onclick = () => {
    video.play().catch(() => { video.controls = true })
    video.focus()
  }
  video.addEventListener('play', () => {
    video.controls = true
    play.hidden = true
  })
}

function forms() {
  const form = document.querySelector('form.form')
  if (!form) return
  form.noValidate = true
  const status = form.querySelector('[data-form-status]')
  let message = ''
  let invalid = 0
  function say(key, count = 0) {
    message = key
    invalid = count
    status.textContent = (form.dataset[key] || '').replace('{n}', count)
  }
  document.addEventListener('orbit-language', () => say(message, invalid))
  const fields = [...form.querySelectorAll('.field')]
  const inputs = field => [...field.querySelectorAll('input')]
  function check(field) {
    const list = inputs(field)
    // A group of checkboxes needs one choice. Everything else uses native validation.
    const ok = list[0].type === 'checkbox' ? list.some(i => i.checked) : list.every(i => i.checkValidity())
    field.toggleAttribute('data-invalid', !ok)
    if (list.length === 1) list[0].setAttribute('aria-invalid', !ok)
    field.querySelector('.field__error').hidden = ok
    return ok
  }
  for (const field of fields) field.addEventListener('input', ({target}) => {
    // "None yet" and a CLI exclude each other.
    if (target.type === 'checkbox' && target.checked) {
      for (const other of inputs(field)) {
        if ('only' in other.dataset !== 'only' in target.dataset) other.checked = false
      }
    }
    if (field.hasAttribute('data-invalid')) check(field)
  })
  form.addEventListener('submit', async e => {
    const bad = fields.filter(field => !check(field))
    if (bad.length) {
      e.preventDefault()
      say('fix', bad.length)
      inputs(bad[0])[0].focus()
      return
    }
    say('')
    const endpoint = form.dataset.endpoint.trim()
    if (!/^https?:\/\//.test(endpoint) && !endpoint.startsWith('/')) return
    e.preventDefault()
    const button = form.querySelector('[type="submit"]')
    const wait = setTimeout(() => say('sending'), 300)
    button.disabled = true
    button.setAttribute('aria-busy', 'true')
    try {
      const res = await fetch(endpoint, {method: 'POST', body: new FormData(form), headers: {Accept: 'application/json'}})
      if (!res.ok) throw new Error(String(res.status))
      clearTimeout(wait)
      form.reset()
      say('sent')
    } catch {
      clearTimeout(wait)
      say('failed')
    } finally {
      button.disabled = false
      button.removeAttribute('aria-busy')
    }
  })
}
forms()

// Interactive Security Showcase tabs and Restricted/Trusted preview toggle.
const secTabs = [...document.querySelectorAll('[data-sec]')]
const trustPanel = document.querySelector('#sec-panel-trust')
const trustCopy = {
  vi: {
    restricted: {
      badge: 'Restricted',
      gitRead: 'Tắt hook & filter của repo',
      gitWrite: 'Liệt kê .husky/pre-commit và hỏi trước',
      codex: 'read-only sandbox · hỏi mọi lệnh',
      claude: 'Ép hỏi lệnh ghi/chạy · tắt project hooks',
      otherAgents: 'Chặn khởi chạy ở repo Restricted',
      note: 'Mọi repo mới gắn vào hoặc bị thay thư mục tại cùng đường dẫn đều tự động trở về Restricted.'
    },
    trusted: {
      badge: 'Trusted',
      gitRead: 'Vẫn tắt hook & filter khi đọc trạng thái',
      gitWrite: 'Chạy theo cấu hình Git của bạn',
      codex: 'Theo mức quyền bạn chọn trong Chat',
      claude: 'Chặn project settings rủi ro khi cần',
      otherAgents: 'Được phép mở theo thiết lập từng agent',
      note: 'Trusted chỉ xác nhận nguồn gốc dự án, không đảm bảo mã nguồn an toàn. Bấm Thu hồi tin cậy sẽ dừng phiên đang chạy ngay lập tức.'
    }
  },
  en: {
    restricted: {
      badge: 'Restricted',
      gitRead: 'Project hooks & filters disabled',
      gitWrite: 'Lists .husky/pre-commit and asks once',
      codex: 'read-only sandbox · asks before every command',
      claude: 'Ask rules on acting tools · project hooks off',
      otherAgents: 'Blocked from starting in Restricted repos',
      note: 'Every newly attached repo — or a different folder swapped into the same path — starts Restricted.'
    },
    trusted: {
      badge: 'Trusted',
      gitRead: 'Still disables repo hooks & filters on read',
      gitWrite: 'Runs with your normal Git configuration',
      codex: 'Follows the access mode chosen in Chat',
      claude: 'Still guards risky project settings when needed',
      otherAgents: 'Available under each agent’s own settings',
      note: 'Trusted confirms origin only and never guarantees code is safe. Revoking trust ends active sessions immediately.'
    }
  }
}
function renderTrustMode(mode) {
  if (!trustPanel) return
  trustPanel.dataset.trustState = mode
  const copy = trustCopy[root.lang][mode]
  trustPanel.querySelector('[data-trust-badge]').textContent = copy.badge
  for (const el of trustPanel.querySelectorAll('[data-trust-text]')) {
    el.textContent = copy[el.dataset.trustText]
  }
  trustPanel.querySelector('[data-trust-note]').textContent = copy.note
  for (const btn of trustPanel.querySelectorAll('[data-trust-mode]')) {
    btn.setAttribute('aria-pressed', btn.dataset.trustMode === mode)
  }
}
if (secTabs.length) {
  function selectSecTab(tab) {
    for (const button of secTabs) {
      const active = button === tab
      button.setAttribute('aria-selected', active)
      const panel = document.getElementById(button.getAttribute('aria-controls'))
      panel.hidden = !active
      if (active) transition(panel, {opacity: [.45, 1], transform: ['translateY(6px)', 'none']}, .28)
    }
  }
  for (const [i, tab] of secTabs.entries()) {
    tab.onclick = () => selectSecTab(tab)
    tab.onkeydown = e => {
      const delta = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }[e.key]
      if (!delta) return
      e.preventDefault()
      const next = secTabs[(i + delta + secTabs.length) % secTabs.length]
      next.focus()
      selectSecTab(next)
    }
  }
  for (const btn of trustPanel.querySelectorAll('[data-trust-mode]')) {
    btn.onclick = () => {
      if (trustPanel.dataset.trustState === btn.dataset.trustMode) return
      renderTrustMode(btn.dataset.trustMode)
      transition(trustPanel.querySelector('.mock-rules'), {opacity: [.55, 1]}, .24)
    }
  }
}

document.addEventListener('orbit-language', () => {
  theme.setAttribute('aria-label', localized('Dùng giao diện sáng', 'Use light theme'))
  if (video) video.querySelector('track').track.mode = localized('disabled', 'showing')
  if (flow) describeView(flow.dataset.stage)
  if (trustPanel) renderTrustMode(trustPanel.dataset.trustState || 'restricted')
  for (const shot of document.querySelectorAll('.block .shot')) labelShot(shot)
})
setupLanguage()

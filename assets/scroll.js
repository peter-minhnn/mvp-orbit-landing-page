// Use the same clock as ScrollTrigger and keep the actual page scroll position
// authoritative. No transformed page wrapper or permanent animation loop.
function smoothWheel() {
  const listeners = new AbortController()
  const {signal} = listeners
  let running = false
  let position = 0
  let target = 0

  function stop() {
    if (!running) return
    gsap.ticker.remove(advance)
    running = false
  }

  function advance(time, elapsed) {
    // A focus change, anchor or scrollbar drag can take over between frames.
    if (Math.abs(scrollY - position) > 1) return stop()
    const distance = target - position
    const done = Math.abs(distance) < 1
    // Frame-rate independent damping. Don't replay a whole stalled frame at once.
    const fraction = 1 - Math.exp(-Math.min(elapsed, 32) / 85)
    position = done ? target : position + distance * fraction
    window.scrollTo({top: position, behavior: 'instant'})
    if (done) stop()
  }

  function wheel(event) {
    if (!event.cancelable || event.defaultPrevented || event.ctrlKey || event.metaKey ||
        event.shiftKey || event.altKey || event.deltaMode === WheelEvent.DOM_DELTA_PAGE ||
        Math.abs(event.deltaX) >= Math.abs(event.deltaY) || dialog.open || document.fullscreenElement) {
      return stop()
    }
    const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 24 : 1
    const delta = event.deltaY * unit * .68
    const limit = document.documentElement.scrollHeight - innerHeight
    if (!running || Math.abs(scrollY - position) > 1) position = target = scrollY
    // Drop momentum immediately on reversal and bound the remaining travel
    // after a fast trackpad flick or several consecutive wheel notches.
    if ((target - position) * delta < 0) target = position
    const travel = Math.min(220, innerHeight * .32)
    const pending = gsap.utils.clamp(-travel, travel, target - position + delta)
    target = gsap.utils.clamp(0, limit, position + pending)
    event.preventDefault()
    if (!running && position !== target) {
      running = true
      gsap.ticker.add(advance)
    }
  }

  window.addEventListener('wheel', wheel, {passive: false, signal})
  for (const event of ['pointerdown', 'touchstart', 'keydown', 'blur', 'resize', 'pagehide']) {
    window.addEventListener(event, stop, {passive: true, signal})
  }
  return () => {
    stop()
    listeners.abort()
  }
}

if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger)
  ScrollTrigger.config({ignoreMobileResize: true})

  const media = gsap.matchMedia()
  media.add({
    motion: '(prefers-reduced-motion: no-preference)',
    desktop: '(min-width: 801px)'
  }, ({conditions}) => {
    if (!conditions.motion || paused) return
    const desktop = conditions.desktop
    const lift = desktop ? 12 : 6
    const stopWheel = smoothWheel()

    function reveal(trigger, targets, from, end = 'top 54%') {
      gsap.from(targets, {
        ...from,
        ease: 'sine.inOut',
        scrollTrigger: {
          trigger,
          start: 'clamp(top bottom)',
          end: 'clamp(' + end + ')',
          // Wheel motion is already eased. A second delay here makes the
          // content continue drifting after the page stops.
          scrub: true
        }
      })
    }

    // The workspace grows into the reading area as the repository wires pass.
    reveal('.display', '.display', {scale: desktop ? .98 : .99}, 'top 35%')

    for (const section of document.querySelectorAll('.block')) {
      const copy = section.matches('.pair') ? section.firstElementChild : section
      const intro = copy.querySelectorAll(':scope > h2, :scope > p')
      reveal(copy, intro, {opacity: .7, y: lift, stagger: .05})

      const panel = section.querySelector(':scope > .tour, :scope > video, :scope > .shot')
      if (panel) {
        // The two CLI and privacy screenshots approach from opposite sides.
        const side = section.id === 'privacy' ? -1 : 1
        const demo = panel.matches('video')
        reveal(panel, panel, {
          opacity: .72,
          y: lift,
          x: desktop && panel.matches('.shot') ? side * 8 : 0,
          scale: demo && desktop ? .975 : 1
        }, demo ? 'top 40%' : 'top 50%')
      } else {
        const action = section.lastElementChild
        reveal(action, action, {y: lift, opacity: .8})
      }
    }

    // A locale switch, font swap or expanding panel can move every later
    // trigger. Wait for the layout to settle instead of refreshing per frame.
    let refreshTimer
    const layout = new ResizeObserver(() => {
      clearTimeout(refreshTimer)
      refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 100)
    })
    document.querySelectorAll('main > section').forEach(section => layout.observe(section))
    return () => {
      stopWheel()
      clearTimeout(refreshTimer)
      layout.disconnect()
    }
  })

  motionButton.addEventListener('click', () => gsap.matchMediaRefresh())
}

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useMedia(query) {
  return useSyncExternalStore(
    (notify) => {
      const media = window.matchMedia(query)
      media.addEventListener('change', notify)
      return () => media.removeEventListener('change', notify)
    },
    () => window.matchMedia(query).matches,
  )
}

export const useIsPhone = () => useMedia('(max-width: 859px)')

// [ref, inView]. `once` keeps it true after the first time.
export function useInView({ once = false, margin = '0px', threshold = 0.15 } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node) return undefined
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (entry.isIntersecting && once) io.disconnect()
      },
      { rootMargin: margin, threshold },
    )
    io.observe(node)
    return () => io.disconnect()
  }, [once, margin, threshold])
  return [ref, inView]
}

// [ref, on]. Turns on, for good, when the thing is in view and the page has stopped moving for a
// moment (or after `most` ms of slow scrolling). An animation then never fights with a swipe.
export function useSettled({ threshold = 0.25, most = 900 } = {}) {
  const [ref, inView] = useInView({ threshold })
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (!inView || on) return undefined
    const start = () => setOn(true)
    let still = setTimeout(start, 140)
    const cap = setTimeout(start, most)
    const moved = () => { clearTimeout(still); still = setTimeout(start, 140) }
    window.addEventListener('scroll', moved, { passive: true })
    return () => { clearTimeout(still); clearTimeout(cap); window.removeEventListener('scroll', moved) }
  }, [inView, on, most])
  return [ref, on]
}

// On a phone a scene plays through once and then rests, so nothing keeps moving behind the reader.
const playsOnce = () => window.matchMedia('(max-width: 859px)').matches

// Walks 0..durations.length-1 while `play` is on, then loops (once on a phone). With reduced motion
// it rests on `rest`.
export function useSteps(durations, play, rest = durations.length - 1) {
  const [step, setStep] = useState(() => (reducedMotion() ? rest : 0))
  useEffect(() => {
    if (!play || reducedMotion()) return undefined
    if (step === rest && playsOnce()) return undefined
    const timer = setTimeout(() => setStep((s) => (s + 1) % durations.length), durations[step])
    return () => clearTimeout(timer)
  }, [play, step, durations, rest])
  return step
}

// Counts up while `play` is on: for ever, or `once` steps on a phone.
export function useTick(ms, play, start = 0, once = 8) {
  const [tick, setTick] = useState(start)
  const done = tick - start >= once
  useEffect(() => {
    if (!play || reducedMotion() || (done && playsOnce())) return undefined
    const timer = setInterval(() => setTick((t) => t + 1), ms)
    return () => clearInterval(timer)
  }, [ms, play, done])
  return tick
}

// A number that rolls to its new value. Redrawing text on every frame costs a phone its smooth
// scrolling, so there it changes about 16 times a second.
export function useRolling(value, ms = 700) {
  const [shown, setShown] = useState(value)
  const from = useRef(value)
  useEffect(() => {
    if (reducedMotion()) {
      from.current = value
      setShown(value)
      return undefined
    }
    const a = from.current
    const t0 = performance.now()
    const gap = playsOnce() ? 60 : 0
    let last = 0
    let raf = requestAnimationFrame(function run(now) {
      const p = Math.min(1, (now - t0) / ms)
      if (p < 1 && now - last < gap) {
        raf = requestAnimationFrame(run)
        return
      }
      last = now
      const next = a + (value - a) * (1 - (1 - p) ** 3)
      from.current = next
      setShown(next)
      if (p < 1) raf = requestAnimationFrame(run)
    })
    return () => cancelAnimationFrame(raf)
  }, [value, ms])
  return shown
}

// The request form is its own screen on a phone, and the foot of every page on a desktop.
export const useContactLink = () => (useIsPhone() ? '/contact' : '#contact')

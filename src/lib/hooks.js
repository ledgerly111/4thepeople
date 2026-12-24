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

// Walks 0..durations.length-1 and loops while `play` is on. With reduced motion it rests on `rest`.
export function useSteps(durations, play, rest = durations.length - 1) {
  const [step, setStep] = useState(() => (reducedMotion() ? rest : 0))
  useEffect(() => {
    if (!play || reducedMotion()) return undefined
    const timer = setTimeout(() => setStep((s) => (s + 1) % durations.length), durations[step])
    return () => clearTimeout(timer)
  }, [play, step, durations])
  return step
}

// Counts up for ever while `play` is on.
export function useTick(ms, play, start = 0) {
  const [tick, setTick] = useState(start)
  useEffect(() => {
    if (!play || reducedMotion()) return undefined
    const timer = setInterval(() => setTick((t) => t + 1), ms)
    return () => clearInterval(timer)
  }, [ms, play])
  return tick
}

// A number that rolls to its new value.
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
    let raf = requestAnimationFrame(function run(now) {
      const p = Math.min(1, (now - t0) / ms)
      const next = a + (value - a) * (1 - (1 - p) ** 3)
      from.current = next
      setShown(next)
      if (p < 1) raf = requestAnimationFrame(run)
    })
    return () => cancelAnimationFrame(raf)
  }, [value, ms])
  return shown
}

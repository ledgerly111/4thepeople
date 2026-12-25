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

// The request form is its own screen on a phone, and the foot of every page on a desktop.
export const useContactLink = () => (useIsPhone() ? '/contact' : '#contact')

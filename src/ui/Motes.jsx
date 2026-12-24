import { useEffect, useRef } from 'react'
import { reducedMotion } from '../lib/hooks'

// Dust in the light: small warm dots that drift up and twinkle. `spread(x01, y01)` returns 0..1,
// how likely a mote is to live there, so they gather around the beam. Stops when off screen.
export default function Motes({ count = 50, className = '', spread, rise = 1, color = '255 236 224' }) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = reducedMotion()
    let w = 0
    let h = 0
    let raf = 0
    let motes = []
    const place = () => {
      let x = 0
      let y = 0
      for (let tries = 0; tries < 12; tries++) {
        x = Math.random()
        y = Math.random()
        if (!spread || Math.random() < spread(x, y)) break
      }
      return { x: x * w, y: y * h, r: 0.5 + Math.random() ** 3 * 2.1, v: (0.06 + Math.random() * 0.22) * rise, s: Math.random() * 6.28, a: 0.25 + Math.random() * 0.75, life: Math.random() }
    }
    const draw = (now) => {
      ctx.clearRect(0, 0, w, h)
      for (const m of motes) {
        m.life += 0.0016
        if (m.life > 1) Object.assign(m, place(), { life: 0 })
        m.y -= m.v
        m.x += Math.sin(now / 1900 + m.s) * 0.12
        const fade = Math.sin(Math.PI * m.life) * (0.65 + 0.35 * Math.sin(now / 420 + m.s))
        ctx.fillStyle = `rgb(${color} / ${Math.max(0, m.a * fade)})`
        ctx.beginPath()
        ctx.arc(m.x, m.y, m.r, 0, 6.2832)
        ctx.fill()
      }
    }
    const loop = (now) => {
      draw(now)
      raf = requestAnimationFrame(loop)
    }
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      motes = Array.from({ length: count }, place)
      if (still) draw(0)
    }
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      if (e.isIntersecting && !still) raf = requestAnimationFrame(loop)
    })
    io.observe(canvas)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [count, spread, rise, color])
  return <canvas ref={ref} className={`motes ${className}`} aria-hidden="true" />
}

import { useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import Icon from './Icon'
import { coverOf, loadFilm } from './films'
import { reducedMotion } from '../lib/hooks'

const SIZE = { wide: [1440, 810], square: [960, 960], tilt: [1280, 800] }
const calm = () => reducedMotion() || Boolean(navigator.connection?.saveData)

// A silent 3D film that goes round and round. It is fetched when it comes near the screen and plays
// only while it is on it. People who asked for less movement or less data see the cover and can
// press play. Times are the story's own: the file starts at `still`, the moment the cover shows.
// `control` gets { seek(time, end) }: jump there and, with `end`, rest there for a while.
export default function Film({ name, shape, seconds, still, label, eager = false, onTime, control, className = '' }) {
  const box = useRef(null)
  const video = useRef(null)
  const seen = useRef(false)
  const held = useRef(0)
  const watch = useRef(0)
  const [on, setOn] = useState(() => !calm())
  const [near, setNear] = useState(false)
  const [src, setSrc] = useState(null)
  const [rolling, setRolling] = useState(false)

  useEffect(() => {
    const close = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); close.disconnect() } }, { rootMargin: '320px 0px' })
    close.observe(box.current)
    return () => close.disconnect()
  }, [])

  useEffect(() => {
    if (!near || !on || src) return undefined
    let here = true
    loadFilm(name, shape).then((s) => here && setSrc(s), () => here && setOn(false))
    return () => { here = false }
  }, [near, on, src, name, shape])

  const sync = useCallback(() => {
    const v = video.current
    if (!v?.src) return
    if (on && seen.current && !held.current) v.play().catch((e) => { if (e.name === 'NotAllowedError') setOn(false) })
    else v.pause()
  }, [on])

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { seen.current = e.isIntersecting; sync() }, { threshold: 0.3 })
    io.observe(box.current)
    return () => io.disconnect()
  }, [sync, src])

  const free = () => { cancelAnimationFrame(watch.current); clearTimeout(held.current); held.current = 0 }
  useEffect(() => free, [])

  const now = useCallback(() => (video.current.currentTime + still) % seconds, [still, seconds])
  useImperativeHandle(control, () => ({
    seek(time, end) {
      const v = video.current
      free()
      setOn(true)
      const go = () => {
        v.currentTime = (time - still + seconds) % seconds
        sync()
        if (end === undefined) return
        const look = () => {
          if (!v.seeking && (now() - time + seconds + 0.05) % seconds >= end - time) {
            v.pause()
            if (calm()) setOn(false)
            else held.current = setTimeout(() => { held.current = 0; sync() }, 5000)
          } else watch.current = requestAnimationFrame(look)
        }
        watch.current = requestAnimationFrame(look)
      }
      if (v.readyState) go()
      else { setNear(true); v.addEventListener('loadedmetadata', go, { once: true }) }
    },
  }), [now, seconds, still, sync])

  const [width, height] = SIZE[shape]
  return (
    <div ref={box} className={`film is-${shape} ${rolling ? 'is-rolling' : ''} ${className}`}>
      <img src={coverOf(name, shape)} alt={label} width={width} height={height} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async" draggable="false" />
      <video
        ref={(v) => { video.current = v; if (v) { v.muted = true; v.defaultMuted = true } }}
        src={src ?? undefined} width={width} height={height} muted loop playsInline disablePictureInPicture disableRemotePlayback preload="auto" tabIndex={-1} aria-hidden="true"
        onPlaying={() => setRolling(true)} onTimeUpdate={() => onTime?.(now())}
      />
      <button type="button" className="film__btn" aria-label={on ? 'Pause the film' : 'Play the film'} onClick={() => { free(); setOn(!on) }}><Icon name={on ? 'pause' : 'play'} size={13} /></button>
    </div>
  )
}

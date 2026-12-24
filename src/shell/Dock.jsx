import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Btn from '../ui/Btn'
import { usePlan } from '../lib/plan'

// Phone only: the request button waits at the thumb once the first screen has gone, and steps
// aside when the form itself is on screen.
export default function Dock() {
  const { picked } = usePlan()
  const { pathname } = useLocation()
  const [show, setShow] = useState(false)
  useEffect(() => {
    const check = () => {
      const form = document.getElementById('contact')
      const atForm = form && form.getBoundingClientRect().top < window.innerHeight * 0.72
      setShow(window.scrollY > window.innerHeight * 0.75 && !atForm)
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    return () => window.removeEventListener('scroll', check)
  }, [pathname])
  return (
    <div className={`dock ${show ? 'is-up' : ''}`} inert={!show}>
      <Btn href="#contact" className="btn--wide">
        {picked.length ? <>Request <b key={picked.length} className="dock__count">{picked.length}</b> {picked.length === 1 ? 'package' : 'packages'}</> : 'Request a quote'}
      </Btn>
    </div>
  )
}

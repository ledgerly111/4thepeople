import { useId } from 'react'
import { LOGO_DOT, LOGO_FOUR, LOGO_P_HOLE, LOGO_TP, LOGO_VIEWBOX } from './logoPaths'

// The wordmark at the top of the 4TP app's sidebar, in its dark-theme colours.
export default function Logo({ className = '', title = '4TP' }) {
  const id = useId()
  return (
    <svg viewBox={LOGO_VIEWBOX} role="img" aria-labelledby={id} className={`logo ${className}`}>
      <title id={id}>{title}</title>
      <path className="logo__four" d={LOGO_FOUR} />
      <path className="logo__tp" d={`${LOGO_TP} ${LOGO_P_HOLE}`} fillRule="evenodd" />
      <path className="logo__dot" d={LOGO_DOT} />
    </svg>
  )
}

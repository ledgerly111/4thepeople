// BYTE AI's face, drawn as in the 4TP app (ledgerly-react src/components/byte/): a glossy orb with violet,
// pink and blue light turning inside and two soft capsule eyes. The light turns all the time, in every
// state. `state` sets what else it is doing:
//   static    nothing else (older chat messages, icons)
//   idle      floats, breathes, blinks and glances around (the welcome screen)
//   thinking  the light turns faster while it looks up and to the side
//   scanning  a band of light sweeps across while its eyes read left and right (looking something up)
//   typing    three dots bounce under its eyes while the answer appears
//   done      rings pulse out once and it smiles with its eyes (the answer is in)
// Each moving part is its own box, so the graphics chip moves it and a phone's scrolling stays smooth.
// <byte-orb> is a plain unknown element: page styles for `span` or `i` cannot reach it.
import { useEffect, useRef } from 'react'
import './byte-aurora.css'

const LABELS = { thinking: 'is thinking', scanning: 'is reading', typing: 'is answering' }
const SPEED = { thinking: 2, scanning: 1.4 }

export default function ByteAurora({ size = 40, state = 'static', className = '', title = 'BYTE' }) {
  const light = useRef(null)
  // Changes the speed without a jump: the light goes on from where it is.
  useEffect(() => { light.current.getAnimations?.().forEach((a) => a.updatePlaybackRate(SPEED[state] ?? 1)) }, [state])
  const name = title ? { role: 'img', 'aria-label': LABELS[state] ? `${title} ${LABELS[state]}` : title } : { 'aria-hidden': true }
  return (
    <byte-orb class={`byte-aurora is-${state} ${className}`.trim()} style={{ '--orb': `${size}px` }} {...name}>
      {state === 'done' ? <svg viewBox="0 0 64 64" className="byte-aurora__rings">{['#8b5cf6', '#ff5c8a', '#38bdf8'].map((c) => <circle key={c} cx="32" cy="32" r="28" fill="none" stroke={c} strokeWidth="2.5" />)}</svg> : null}
      <byte-orb class="byte-aurora__body">
        <byte-orb class="byte-aurora__disc">
          <byte-orb class="byte-aurora__breath"><byte-orb ref={light} class="byte-aurora__swirl" /></byte-orb>
          <byte-orb class="byte-aurora__gloss" />
          {state === 'scanning' ? <byte-orb class="byte-aurora__band" /> : null}
        </byte-orb>
        <byte-orb class="byte-aurora__eyes" />
        {state === 'typing' ? <byte-orb class="byte-aurora__dots"><byte-orb /><byte-orb /><byte-orb /></byte-orb> : null}
      </byte-orb>
    </byte-orb>
  )
}

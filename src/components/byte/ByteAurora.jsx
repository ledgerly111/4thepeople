// BYTE AI's face, the Eclipse orb of the 4TP app (ledgerly-react src/components/byte/): a dark disc over a
// ball of violet, pink and blue light, so only a bright edge shows, with two white capsule eyes in front.
// The light circles the edge all the time, in every state. `state` sets what else it is doing:
//   static    nothing else (older chat messages, icons)
//   idle      floats, blinks and glances about (the welcome screen)
//   thinking  the light circles faster and its eyes follow it
//   scanning  the light swings over the top while its eyes read left and right (looking something up)
//   typing    three dots bounce under its eyes while the answer appears
//   done      the dark lifts for a moment, rings pulse out and it smiles with its eyes
// Each moving part is its own box, so the graphics chip moves it and a phone's scrolling stays smooth.
// <byte-orb> is a plain unknown element: page styles for `span` or `i` cannot reach it.
import './byte-aurora.css'

const LABELS = { thinking: 'is thinking', scanning: 'is reading', typing: 'is answering' }
// Small icons are drawn bolder: a wider bright edge, larger eyes and no glow around it.
const SMALL = 32

export default function ByteAurora({ size = 40, state = 'static', className = '', title = 'BYTE' }) {
  const name = title ? { role: 'img', 'aria-label': LABELS[state] ? `${title} ${LABELS[state]}` : title } : { 'aria-hidden': true }
  return (
    <byte-orb class={`byte-aurora is-${state} ${size < SMALL ? 'is-small' : ''} ${className}`.trim()} style={{ '--orb': `${size}px` }} {...name}>
      {state === 'done' ? <svg viewBox="0 0 64 64" className="byte-aurora__rings">{['#8b5cf6', '#ff5c8a', '#38bdf8'].map((c) => <circle key={c} cx="32" cy="32" r="28" fill="none" stroke={c} strokeWidth="2.5" />)}</svg> : null}
      <byte-orb class="byte-aurora__body">
        {size < SMALL ? null : <byte-orb class="byte-aurora__glow" />}
        <byte-orb class="byte-aurora__disc">
          <byte-orb class="byte-aurora__swirl" />
          <byte-orb class="byte-aurora__shade" />
          <byte-orb class="byte-aurora__rim" />
        </byte-orb>
        <byte-orb class="byte-aurora__look"><byte-orb class="byte-aurora__eyes" /></byte-orb>
        {state === 'typing' ? <byte-orb class="byte-aurora__dots"><byte-orb /><byte-orb /><byte-orb /></byte-orb> : null}
      </byte-orb>
    </byte-orb>
  )
}

import ByteAurora from '../components/byte/ByteAurora'
import Icon from '../ui/Icon'

// The app's thinking animation: the orb, "Thinking" with light running through it, and what Byte is doing.
export default function ByteWorking({ scanning = false, icon = 'wand-magic-sparkles', line, seconds = 0, className = '' }) {
  return (
    <div className={`bw ${className}`}>
      <ByteAurora size={40} state={scanning ? 'scanning' : 'thinking'} title="" />
      <div>
        <p className="bw__word"><span>Thinking</span>{seconds > 2 ? <small>{seconds}s</small> : null}</p>
        <p key={line} className={`bw__line ${scanning ? 'is-looking' : ''}`}><Icon name={icon} size={12} /><span>{line}</span></p>
      </div>
    </div>
  )
}

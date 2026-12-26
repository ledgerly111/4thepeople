import './byte-aurora.css'

// The word beside the orb while BYTE works, as in the app. Its light passes over the letters in time with
// the light going round the orb (both take 3 seconds).
export default function ByteThinking({ text = 'Thinking', className = '' }) {
  const letters = [...text]
  return (
    <span className={`byte-lamp ${className}`.trim()} style={{ '--byte-letters': letters.length }}>
      <span className="byte-lamp__text">{text}</span>
      {letters.map((letter, index) => <span key={index} className="byte-lamp__letter" style={{ '--i': index }} aria-hidden="true">{letter}</span>)}
    </span>
  )
}

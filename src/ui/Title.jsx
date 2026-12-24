import { Fragment } from 'react'
import { useInView } from '../lib/hooks'

const A = [217, 119, 87]
const B = [250, 214, 196]
const mix = (t) => `rgb(${A.map((a, i) => Math.round(a + (B[i] - a) * t)).join(' ')})`

// A heading whose letters rise out of a mask one after another. `lines` is an array of strings;
// text between *stars* is lit from terracotta to cream.
export default function Title({ as: Tag = 'h2', lines, className = '', delay = 0 }) {
  const [ref, inView] = useInView({ once: true, threshold: 0.3 })
  let n = 0
  return (
    <Tag ref={ref} className={`title ${inView ? 'is-in' : ''} ${className}`} style={{ '--delay': `${delay}ms` }} aria-label={lines.join(' ').replaceAll('*', '')}>
      {lines.map((line) => {
        let lit = false
        const litChars = (line.match(/\*(.+?)\*/)?.[1] ?? '').length
        let litAt = 0
        return (
          <span key={line} className="title__line" aria-hidden="true">
            {line.split(' ').map((word, w) => (
              <Fragment key={w}>{w ? ' ' : null}<span className="title__word">
                {[...word].map((ch, c) => {
                  if (ch === '*') {
                    lit = !lit
                    return null
                  }
                  const style = { '--n': n++ }
                  if (lit) style.color = mix(litAt++ / Math.max(1, litChars - 1))
                  return <span key={c} className="title__char" style={style}>{ch}</span>
                })}
              </span></Fragment>
            ))}
          </span>
        )
      })}
    </Tag>
  )
}

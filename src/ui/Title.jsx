import { Fragment } from 'react'
import { useInView } from '../lib/hooks'

// A heading whose words rise out of a mask one after another. `lines` is an array of strings;
// text between *stars* takes the accent colour.
export default function Title({ as: Tag = 'h2', lines, className = '', delay = 0 }) {
  const [ref, inView] = useInView({ once: true, threshold: 0.2 })
  let n = 0
  return (
    <Tag ref={ref} className={`title ${inView ? 'is-in' : ''} ${className}`} style={{ '--delay': `${delay}ms` }}>
      {lines.map((line, l) => {
        const lit = line.startsWith('*')
        return (
          <Fragment key={line}>
            {l ? ' ' : null}
            <span className={`title__line ${lit ? 'is-lit' : ''}`}>
              {line.replaceAll('*', '').split(' ').map((word, w) => (
                <Fragment key={w}>{w ? ' ' : null}<span className="title__word"><span style={{ '--n': n++ }}>{word}</span></span></Fragment>
              ))}
            </span>
          </Fragment>
        )
      })}
    </Tag>
  )
}

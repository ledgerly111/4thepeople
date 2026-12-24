import { useInView } from '../lib/hooks'

export default function Reveal({ as: Tag = 'div', className = '', delay = 0, kind = 'rise', style, children, ...rest }) {
  const [ref, inView] = useInView({ once: true, threshold: 0.12 })
  return (
    <Tag ref={ref} className={`reveal reveal--${kind} ${inView ? 'is-in' : ''} ${className}`} style={{ '--delay': `${delay}ms`, ...style }} {...rest}>
      {children}
    </Tag>
  )
}

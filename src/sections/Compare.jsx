import { Fragment, useEffect, useRef, useState } from 'react'
import { PACKAGES } from '../data/packages'
import { COMPARE, COMPARE_PLANS } from '../data/plans'
import Icon from '../ui/Icon'

const PLANS = COMPARE_PLANS.map((slug) => PACKAGES.find((p) => p.slug === slug))
const Mark = ({ v }) => {
  if (v === 'y') return <span className="cmp__yes" role="img" aria-label="Included"><Icon name="check" size={12} /></span>
  if (v === 'n') return <span className="cmp__no" role="img" aria-label="Not part of this plan"><Icon name="minus" size={11} /></span>
  return <span className="cmp__extra">{v === 'x' ? 'Extra' : 'Ask us'}</span>
}

// Every feature in every plan. Where it is wider than the screen it scrolls sideways, the feature
// names stay in place, and it opens on the plan of `mine`.
export default function Compare({ mine }) {
  const box = useRef(null)
  const [wide, setWide] = useState(false)
  const [moved, setMoved] = useState(false)
  const at = COMPARE_PLANS.indexOf(mine)
  const cls = (i) => (i === at ? `is-mine is-${PLANS[i].tone}` : undefined)

  useEffect(() => {
    const node = box.current
    const size = new ResizeObserver(() => setWide(node.scrollWidth > node.clientWidth + 2))
    size.observe(node)
    return () => size.disconnect()
  }, [])
  useEffect(() => {
    const node = box.current
    const head = node.querySelectorAll('thead th')
    if (at >= 0 && head[at + 1]) node.scrollLeft = head[at + 1].offsetLeft - head[0].offsetWidth - 6
  }, [at])

  return (
    <>
      <p className={`cmp__hint ${wide ? 'is-on' : ''}`}><Icon name="arrow-right" size={12} />Swipe the table to see every plan<Icon name="arrow-right" size={12} /></p>
      <div ref={box} className={`cmp ${moved ? 'is-moved' : ''}`} role="region" aria-label="Features in every plan" tabIndex={wide ? 0 : undefined} onScroll={(e) => setMoved(e.currentTarget.scrollLeft > 4)}>
        <table>
          <thead><tr><th scope="col">Feature</th>{PLANS.map((p, i) => <th key={p.slug} scope="col" className={cls(i)}>{p.short ?? p.name}</th>)}</tr></thead>
          <tbody>
            {COMPARE.map(([group, rows], g) => (
              <Fragment key={group}>
                <tr className="cmp__group"><th scope="rowgroup">{group}</th>{PLANS.map((p, i) => <th key={p.slug} aria-hidden="true" className={cls(i)}>{g && wide ? p.short ?? p.name : ''}</th>)}</tr>
                {rows.map(([name, marks]) => <tr key={name}><th scope="row">{name}</th>{PLANS.map((p, i) => <td key={p.slug} className={cls(i)}><Mark v={marks[i]} /></td>)}</tr>)}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
      <p className="cmp__key"><span><Mark v="y" /> Included</span><span><Mark v="x" /> Added for a monthly fee</span><span><Mark v="n" /> Not part of this plan</span></p>
    </>
  )
}

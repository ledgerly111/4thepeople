import { Fragment } from 'react'
import { PACKAGES } from '../data/packages'
import { COMPARE, COMPARE_PLANS } from '../data/plans'
import Icon from '../ui/Icon'

const PLANS = COMPARE_PLANS.map((slug) => PACKAGES.find((p) => p.slug === slug))
const Mark = ({ v }) => {
  if (v === 'y') return <span className="cmp__yes" role="img" aria-label="Included"><Icon name="check" size={12} /></span>
  if (v === 'n') return <span className="cmp__no" role="img" aria-label="Not part of this plan"><Icon name="minus" size={11} /></span>
  return <span className="cmp__extra">{v === 'x' ? 'Extra' : 'Ask us'}</span>
}

// Every feature in every plan. With `only`, the column of that one business.
export default function Compare({ only }) {
  const shown = only ? [COMPARE_PLANS.indexOf(only)] : PLANS.map((_, i) => i)
  return (
    <>
      <div className="cmp">
        <table>
          <thead className={only ? 'sr' : ''}><tr><th scope="col">Feature</th>{shown.map((i) => <th key={i} scope="col">{PLANS[i].short ?? PLANS[i].name}</th>)}</tr></thead>
          <tbody>
            {COMPARE.map(([group, rows]) => (
              <Fragment key={group}>
                <tr className="cmp__group"><th scope="rowgroup" colSpan={shown.length + 1}>{group}</th></tr>
                {rows.map(([name, marks]) => <tr key={name}><th scope="row">{name}</th>{shown.map((i) => <td key={i}><Mark v={marks[i]} /></td>)}</tr>)}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
      <p className="cmp__key"><span><Mark v="y" /> Included</span><span><Mark v="x" /> Added for a monthly fee</span><span><Mark v="n" /> Not part of this plan</span></p>
    </>
  )
}

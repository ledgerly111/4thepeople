// A shaft of light that lands on a point. Place it with CSS so its bottom centre is that point.
export default function Beam({ className = '' }) {
  return (
    <div className={`beam ${className}`} aria-hidden="true">
      <i className="beam__wash" />
      <i className="beam__side" />
      <i className="beam__shaft" />
      <i className="beam__core" />
      <i className="beam__flare" />
    </div>
  )
}

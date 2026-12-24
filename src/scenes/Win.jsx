import Icon from '../ui/Icon'

// The app's own frame: page icon and title on the left, a live note on the right.
export default function Win({ icon, title, note, tone = '', className = '', children }) {
  return (
    <div className={`win ${className}`}>
      <div className="win__bar">
        <Icon name={icon} size={14} />
        <strong>{title}</strong>
        {note ? <span className={`win__note ${tone}`} key={note}>{note}</span> : null}
      </div>
      <div className="win__body">{children}</div>
    </div>
  )
}

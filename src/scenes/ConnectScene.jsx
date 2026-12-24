import { useSteps } from '../lib/hooks'
import Icon from '../ui/Icon'
import Win from './Win'

const TIMES = [1600, 1500, 2000, 2600]
const APPS = ['Claude', 'ChatGPT', 'Cursor', 'Copilot', 'Gemini CLI']

export default function ConnectScene({ play }) {
  const step = useSteps(TIMES, play)
  return (
    <Win icon="plug" title="Connectors" note={['Paste the link', 'Sign in with 4TP', 'Reading as you', 'Waiting under AI Requests'][step]} tone={step === 3 ? 'is-warn' : 'is-info'}>
      <div className="cn">
        <p className={`cn__url ${step >= 1 ? 'is-on' : ''}`}><Icon name="plug" size={13} /><code>4tp.software/mcp</code><b>{step >= 1 ? 'Connected' : 'Copy'}</b></p>
        <div className="cn__apps">{APPS.map((a, i) => <span key={a} className={step >= 1 && i === 0 ? 'is-on' : ''}>{a}</span>)}</div>
        <div className="cn__log">
          {[['Sales this month', 'Read'], ['Overdue invoices', 'Read'], ['Draft quotation Q-204', 'Needs approval']].map(([t, s], i) => (
            <p key={t} className={step >= 2 && (i < 2 || step === 3) ? 'is-on' : ''} style={{ '--i': i }}><Icon name={i === 2 ? 'file-signature' : 'magnifying-glass'} size={12} /><span>{t}</span><i className={i === 2 ? 'is-warn' : ''}>{s}</i></p>
          ))}
        </div>
      </div>
    </Win>
  )
}

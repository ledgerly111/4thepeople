import { useRolling } from '../lib/hooks'

const format = (v, dp) => v.toLocaleString('en-US', { minimumFractionDigits: dp, maximumFractionDigits: dp })

export default function Num({ value, dp = 0, ms }) {
  const shown = useRolling(value, ms)
  return <span className="num">{format(shown, dp)}</span>
}

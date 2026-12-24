import { useRolling } from '../lib/hooks'

// Kept, because making a formatter is slow and this runs on every frame of the count.
const formats = [0, 1, 2].map((dp) => new Intl.NumberFormat('en-US', { minimumFractionDigits: dp, maximumFractionDigits: dp }))

export default function Num({ value, dp = 0, ms }) {
  const shown = useRolling(value, ms)
  return <span className="num">{formats[dp].format(shown)}</span>
}

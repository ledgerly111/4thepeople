import { CLOUD } from '../data/prices'
import Money from './Money'

export default function PriceNote({ children }) {
  return <p className="pnote">{children} All prices are before 5% VAT. The cloud service is <Money v={CLOUD} /> a year for each company.</p>
}

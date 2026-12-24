import { useInView } from '../lib/hooks'
import TypingScene from './TypingScene'
import RestaurantScene from './RestaurantScene'
import RetailScene from './RetailScene'
import VanScene from './VanScene'
import MobileScene from './MobileScene'
import ConstructionScene from './ConstructionScene'
import WarehouseScene from './WarehouseScene'
import BooksScene from './BooksScene'
import CrmScene from './CrmScene'
import ByteScene from './ByteScene'
import ConnectScene from './ConnectScene'
import CustomScene from './CustomScene'

const SCENES = {
  typing: TypingScene, restaurant: RestaurantScene, retail: RetailScene, van: VanScene, mobile: MobileScene, construction: ConstructionScene,
  warehouse: WarehouseScene, books: BooksScene, crm: CrmScene, byte: ByteScene, connect: ConnectScene, custom: CustomScene,
}

// A working picture of one part of the app. It only plays while it is on screen, and reads as one
// image to a screen reader.
export default function Scene({ name, label, className = '' }) {
  const [ref, inView] = useInView({ threshold: 0.2 })
  const Body = SCENES[name]
  return (
    <div ref={ref} className={`scene ${className}`} role="img" aria-label={label}>
      <div className="scene__in" inert><Body play={inView} /></div>
    </div>
  )
}

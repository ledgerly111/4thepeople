import Hero from '../sections/Hero'
import Tags from '../sections/Tags'
import Circuit from '../sections/Circuit'
import Packages from '../sections/Packages'
import Bento from '../sections/Bento'
import Addons from '../sections/Addons'
import Core from '../sections/Core'
import Features from '../sections/Features'
import Contact from '../sections/Contact'

export default function DesktopHome() {
  return (
    <>
      <Hero />
      <Packages />
      <Tags />
      <Circuit />
      <Bento />
      <Addons />
      <Core />
      <Features />
      <Contact />
    </>
  )
}

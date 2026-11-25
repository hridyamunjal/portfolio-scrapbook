import { motion, useScroll, useSpring } from 'framer-motion'
import Loader from './components/ui/Loader'
import Nav from './components/ui/Nav'
import StampRails from './components/ui/StampRails'
import Hero from './components/sections/Hero'
import Manifesto from './components/sections/Manifesto'
import Work from './components/sections/Work'
import About from './components/sections/About'
import Experience from './components/sections/Experience'
import Journey from './components/sections/Journey'
import Toolkit from './components/sections/Toolkit'
import Connect from './components/sections/Connect'
import Footer from './components/sections/Footer'

function ScrollPencil() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  return <motion.div aria-hidden="true" style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-ink" />
}

export default function App() {
  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded focus:bg-paper focus:px-3 focus:py-2 focus:text-pencil"
      >
        Skip to work
      </a>
      <Loader />
      <ScrollPencil />
      <StampRails />
      <Nav />
      <main className="relative lg:px-[76px]">
        <Hero />
        <Manifesto />
        <Work />
        <About />
        <Experience />
        <Journey />
        <Toolkit />
        <Connect />
      </main>
      <Footer />
    </>
  )
}

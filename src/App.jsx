import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Departures from './components/Departures'
import FlightLog from './components/FlightLog'
import Skills from './components/Skills'
import Stamps from './components/Stamps'
import Contact from './components/Contact'
import CursorPlane from './components/CursorPlane'

export default function App() {
  return (
    <>
      <div className="grain" aria-hidden="true" />
      <CursorPlane />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Departures />
        <FlightLog />
        <Skills />
        <Stamps />
        <Contact />
      </main>
    </>
  )
}

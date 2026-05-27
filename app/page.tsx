import Image from 'next/image'
import ScreenOne from './components/ScreenOne'
import ScreenTwo from './components/ScreenTwo'
import ScreenTwoTwo from './components/ScreenTwoTwo'
import ScreenThree from './components/ScreenThree'

export default function Home() {
  return (
    <>
      <section id="home" className="h-screen snap-start">
        <ScreenOne />
      </section>

      <section id="projects-one" className="h-screen snap-start">
        <ScreenTwo />
      </section>

      <section id="projects-two" className="h-screen snap-start">
        <ScreenTwoTwo />
      </section>

      <section id="contact" className="h-screen snap-start">
        <ScreenThree />
      </section>
    </>
  )
}

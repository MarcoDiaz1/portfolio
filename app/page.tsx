import Image from 'next/image'
import ScreenOne from './components/ScreenOne'
import ScreenTwo from './components/ScreenTwo'
import ScreenTwoTwo from './components/ScreenTwoTwo'
import ScreenThree from './components/ScreenThree'

export default function Home() {
  return (
    <>
      <section id="home" className="min-h-screen lg:h-screen lg:snap-start">
        <ScreenOne />
      </section>

      <section
        id="projects-one"
        className="min-h-screen lg:h-screen lg:snap-start"
      >
        <ScreenTwo />
      </section>

      <section
        id="projects-two"
        className="min-h-screen lg:h-screen lg:snap-start"
      >
        <ScreenTwoTwo />
      </section>

      <section id="contact" className="min-h-screen lg:h-screen lg:snap-start">
        <ScreenThree />
      </section>
    </>
  )
}

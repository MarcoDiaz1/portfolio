import Image from 'next/image'
import ScreenOne from './components/ScreenOne'

export default function Home() {
  return (
    <>
      <section id="home" className="h-screen snap-start">
        <ScreenOne />
      </section>

      <section id="projects" className="h-screen snap-start">
        Projects
      </section>

      <section id="contact" className="h-screen snap-start">
        Contact
      </section>
    </>
  )
}

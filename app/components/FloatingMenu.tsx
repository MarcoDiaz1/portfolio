'use client'

import { useEffect, useState } from 'react'
import { ImHome } from 'react-icons/im'
import { HiMiniSquaresPlus } from 'react-icons/hi2'
import { MdOutlineContactEmergency } from 'react-icons/md'
import { HiOutlineBars3CenterLeft, HiOutlineXMark } from 'react-icons/hi2'

const sections = ['home', 'projects-one', 'projects-two', 'contact']

export default function FloatingMenu() {
  const [activeSection, setActiveSection] = useState('home')
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const observers = sections.map((section) => {
      const el = document.getElementById(section)

      if (!el) return null

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.intersectionRatio >= 0.8) {
              const id = entry.target.id

              if (id === 'projects-one' || id === 'projects-two') {
                setActiveSection('projects')
              } else {
                setActiveSection(id)
              }
            }
          })
        },
        {
          threshold: 0.8,
        },
      )

      observer.observe(el)

      return observer
    })

    return () => {
      observers.forEach((observer) => observer?.disconnect())
    }
  }, [])

  return (
    <>
      {/* DESKTOP MENU */}
      <nav
        className={`hidden lg:flex fixed top-0 left-0 ${
          activeSection === 'home' ? 'lg:h-[83.5vh] xl:h-[78.5vh]' : 'h-screen'
        } transition-all flex-col justify-around p-4 text-3xl bg-[#fca311db] text-black z-50`}
      >
        <a
          href="#home"
          className={`transition-colors duration-300 ${
            activeSection === 'home'
              ? 'text-[aliceblue]'
              : 'text-black hover:text-[aliceblue]'
          }`}
        >
          <ImHome />
        </a>

        <a
          href="#projects-one"
          className={`transition-colors duration-300 ${
            activeSection === 'projects'
              ? 'text-[aliceblue]'
              : 'text-black hover:text-[aliceblue]'
          }`}
        >
          <HiMiniSquaresPlus />
        </a>

        <a
          href="#contact"
          className={`transition-colors duration-300 ${
            activeSection === 'contact'
              ? 'text-[aliceblue]'
              : 'text-black hover:text-[aliceblue]'
          }`}
        >
          <MdOutlineContactEmergency />
        </a>
      </nav>

      {/* MOBILE BUTTON */}
      <button
        onClick={() => setIsOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-[100] text-white text-4xl"
      >
        <HiOutlineBars3CenterLeft />
      </button>

      {/* OVERLAY */}
      <div
        onClick={() => setIsOpen(false)}
        className={`lg:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-[90] transition-opacity duration-500 ${
          isOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* MOBILE SLIDE MENU */}
      <nav
        className={`lg:hidden fixed top-0 left-0 h-screen w-[75%] bg-[#fca311] z-[95]
        flex flex-col justify-center gap-12 px-10
        transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        {/* CLOSE BUTTON */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-5 right-5 text-4xl text-black"
        >
          <HiOutlineXMark />
        </button>

        <a
          href="#home"
          onClick={() => setIsOpen(false)}
          className={`flex items-center gap-4 text-3xl font-butler uppercase transition-colors ${
            activeSection === 'home' ? 'text-white' : 'text-black'
          }`}
        >
          <ImHome />
          Home
        </a>

        <a
          href="#projects-one"
          onClick={() => setIsOpen(false)}
          className={`flex items-center gap-4 text-3xl font-butler uppercase transition-colors ${
            activeSection === 'projects' ? 'text-white' : 'text-black'
          }`}
        >
          <HiMiniSquaresPlus />
          Projects
        </a>

        <a
          href="#contact"
          onClick={() => setIsOpen(false)}
          className={`flex items-center gap-4 text-3xl font-butler uppercase transition-colors ${
            activeSection === 'contact' ? 'text-white' : 'text-black'
          }`}
        >
          <MdOutlineContactEmergency />
          Contact
        </a>
      </nav>
    </>
  )
}

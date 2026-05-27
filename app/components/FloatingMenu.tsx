'use client'

import { useEffect, useState } from 'react'
import { ImHome } from 'react-icons/im'
import { HiMiniSquaresPlus } from 'react-icons/hi2'
import { MdOutlineContactEmergency } from 'react-icons/md'

const sections = ['home', 'projects-one', 'projects-two', 'contact']

export default function FloatingMenu() {
  const [activeSection, setActiveSection] = useState('home')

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
    <nav
      className={`fixed top-0 left-0 ${activeSection === 'home' ? 'h-[77.2vh]' : 'h-screen'} transition-all flex flex-col justify-around p-4 text-3xl bg-[#fca311db] text-black z-50`}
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
  )
}

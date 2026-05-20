'use client'

import { useEffect, useState } from 'react'
import { ImHome } from 'react-icons/im'
import { HiMiniSquaresPlus } from 'react-icons/hi2'
import { MdOutlineContactEmergency } from 'react-icons/md'

const sections = ['home', 'projects', 'contact']

export default function FloatingMenu() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const observers = sections.map((section) => {
      const el = document.getElementById(section)

      if (!el) return null

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(section)
          }
        },
        {
          threshold: 0.6,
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
            ? 'text-[#14213d]'
            : 'text-black hover:text-[#14213d]'
        }`}
      >
        <ImHome />
      </a>

      <a
        href="#projects"
        className={`transition-colors duration-300 ${
          activeSection === 'projects'
            ? 'text-[#14213d]'
            : 'text-black hover:text-[#14213d]'
        }`}
      >
        <HiMiniSquaresPlus />
      </a>

      <a
        href="#contact"
        className={`transition-colors duration-300 ${
          activeSection === 'contact'
            ? 'text-[#14213d]'
            : 'text-black hover:text-[#14213d]'
        }`}
      >
        <MdOutlineContactEmergency />
      </a>
    </nav>
  )
}

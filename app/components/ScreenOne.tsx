'use client'

import React from 'react'
import Scene from './FloatingCristal'
import { GiCircleClaws } from 'react-icons/gi'

const items = [
  'WEB DEVELOPMENT',
  'MODERN INTERFACES',
  'FRONTEND ENGINEERING',
  'BACKEND SYSTEMS',
  'SCALABLE APIS',
  'CREATIVE DEVELOPMENT',
  'VIDEO STREAMING',
  'PERFORMANCE OPTIMIZATION',
]

const ScreenOne = () => {
  return (
    <div className="flex flex-col justify-end w-screen h-screen relative">
      <div className="flex h-[96vh] w-screen">
        <div className="flex flex-col justify-end h-[96vh] w-[50vw] z-40">
          <div className="relative font-butler flex flex-col items-center m-[2vw] ml-[10vw]">
            <p className="h-[35%] text-[#ffffffcc] text-[8vw]">CREATIVE</p>
            <p className="absolute font-blesh text-[crimson] top-[30%] left-[25%] text-8xl tracking-[.3vw]">
              Full Stack
            </p>
            <p className="text-[#ffffffcc] text-[8vw]">DEVELOPER</p>
            <a
              href="#projects-one"
              className="bg-[crimson] p-[1vw] w-[19vw] rounded-2xl text-center font-butler uppercase cursor-pointer mt-[2vw] text-white hover:bg-[#fca311db] hover:text-black transition-colors duration-300"
            >
              Learn More
            </a>
          </div>

          <div className="text-[#0c111a] text-[1.2vw] bg-[#fca311db] rounded-tr-2xl p-[3vw] font-butler uppercase">
            <p>
              Building modern web applications with React, Next.js, TypeScript
              and Node.js.
            </p>
          </div>
        </div>
        <div className="absolute inset-0 pointer-events-none">
          <Scene />
        </div>
      </div>
      <div className="w-full overflow-hidden bg-[#fca311db] py-3">
        <div className="flex w-max animate-marquee font-jhc">
          {[...items, ...items].map((item, i) => (
            <div
              key={i}
              className="mx-6 flex items-center gap-6 whitespace-nowrap text-black font-extrabold text-2xl"
            >
              <span>{item}</span>
              <span>✦</span>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-[#fca311db] flex items-center justify-center w-[15vw] h-[5vh] absolute bottom-[4vh] right-0">
        <p className=" font-butler uppercase text-black">
          Diego.Vel.Wb@gmail.com
        </p>
      </div>
    </div>
  )
}

export default ScreenOne

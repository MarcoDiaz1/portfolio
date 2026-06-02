'use client'

import React from 'react'
import Scene from './FloatingCristal'
import { GiCircleClaws } from 'react-icons/gi'
import { HiOutlineBars3CenterLeft } from 'react-icons/hi2'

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
        <div className="flex flex-col justify-between md:justify-end h-[96vh] md:w-[50vw] w-screen pt-[19vw] md:pt-0 z-40 ">
          <div className="relative font-butler flex flex-col items-center m-[2vw] md:ml-[10vw] lg:w-[45vw] md:w-screen">
            <p className="h-[35%] text-[#ffffffcc] md:text-[8vw] lg:text-[6vw] text-[12vw]">
              CREATIVE
            </p>
            <p className="absolute font-blesh lg:w-[25vw] text-[crimson] md:top-[7vw] lg:top-[6vw] top-[19%] left-[25%] md:left-[40vw] lg:left-[14vw]  md:text-[5vw] lg:text-[4vw] text-[12vw] tracking-[.3vw]">
              Full Stack
            </p>
            <p className="text-[#ffffffcc] md:text-[8vw] lg:text-[6vw] text-[12vw]">
              DEVELOPER
            </p>
            <a
              href="#projects-one"
              className="bg-[crimson] p-[1vw] md:w-[19vw] w-1/2 rounded-2xl text-center font-butler uppercase cursor-pointer md:mt-[2vw] mt-[4vw] text-white hover:bg-[#fca311db] hover:text-black transition-colors duration-300"
            >
              Learn More
            </a>
          </div>

          <div className="text-[#0c111a] md:text-[1.5vw] text-[5vw] text-center bg-[#fca311db] rounded-tr-2xl h-[17vh] md:h-auto  p-[3vw] font-butler uppercase">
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
              className="mx-6 flex items-center gap-6 whitespace-nowrap text-black font-extrabold md:text-[2vw] lg:text-[1.5vw] text-[3vw]"
            >
              <span>{item}</span>
              <span>✦</span>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-[#fca311db] flex items-center justify-center w-[15vw] md:w-[30vw] h-[5vh] absolute bottom-[4vh] right-0 invisible md:visible text-[1.7vw]">
        <p className=" font-butler uppercase text-black">
          Diego.Vel.Wb@gmail.com
        </p>
      </div>
    </div>
  )
}

export default ScreenOne

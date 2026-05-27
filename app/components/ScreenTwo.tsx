'use client'

import React from 'react'
import Image from 'next/image'
import { GiPillDrop } from 'react-icons/gi'
import { FaAsterisk } from 'react-icons/fa'
import { motion, Variants } from 'framer-motion'

const ScreenTwo = () => {
  const fadeUp: Variants = {
    hidden: {
      opacity: 0,
      y: 80,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  }

  const fadeLeft: Variants = {
    hidden: {
      opacity: 0,
      x: 100,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 1.2,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  return (
    <div className="flex flex-row w-screen h-screen p-4 pl-16">
      <div className="w-[60%] h-full flex flex-col m-2 gap-4">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="w-full h-1/2 rounded-2xl bg-amber-200 relative overflow-hidden"
        >
          <motion.div
            initial={{ scale: 1.15 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full"
          >
            <Image
              src="/img/model01.webp"
              alt="Unique Design"
              className="w-full h-full object-cover rounded-2xl absolute z-0"
              width={1200}
              height={800}
            />
          </motion.div>
          <div className="flex flex-col items-start z-40 absolute top-[5%] left-[5%] w-[90%]  text-amber-300">
            <p className="text-[5vw] font-moglite uppercase">
              Interactive Experiences
            </p>
            <p className="text-[1.5vw] font-moglite mt-4">
              Modern interfaces with fluid animations and immersive
              interactions.
            </p>
          </div>
        </motion.div>
        <div className="w-full h-1/2 gap-4 flex">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl bg-amber-200 w-1/3 h-full relative overflow-hidden"
          >
            <Image
              src="/img/model04.webp"
              alt="Unique Design"
              className="w-full h-full object-cover rounded-2xl absolute z-0"
              width={1200}
              height={800}
            />
            =
            <div className="absolute inset-0 flex items-center justify-center z-40">
              <div className="relative w-[250px] h-[250px] animate-spin [animation-duration:12s]">
                {'CREATIVE FRONTEND DEVELOPER • '.split('').map((char, i) => (
                  <span
                    key={i}
                    className="absolute left-1/2 top-1/2 text-[0.8rem] font-bold text-amber-300"
                    style={{
                      transform: `
              rotate(${i * 12}deg)
              translateY(-110px)
            `,
                      transformOrigin: '0 110px',
                    }}
                  >
                    {char}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
          <div className="rounded-2xl bg-amber-200 w-2/3 h-full relative">
            <Image
              src="/img/model06.webp"
              alt="Unique Design"
              className="w-full h-full object-cover rounded-2xl absolute z-0"
              width={1200}
              height={800}
            />
            <p className="p-4 z-40  absolute top-[5%] left-[5%] font-moglite text-4xl uppercase w-[10vw] text-[crimson]">
              Available for creative frontend projects.
            </p>

            <a
              href="#contact"
              className="text-right absolute rounded-2xl z-50 bottom-4 w-[15vw] p-4 cursor-pointer font-moglite right-4 bg-[crimson] text-amber-300 hover:bg-[crimson] hover:text-amber-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
      <div className="flex flex-col w-[40%] h-full m-2 gap-4">
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.5 }}
          className="rounded-2xl bg-amber-200 w-full h-[80%] relative overflow-hidden"
        >
          {' '}
          <div className="absolute top-[5%] z-40  text-[4vw] flex justify-between items-center w-[90%] left-[5%]">
            <div className="p-7 rounded-full bg-[crimson] text-amber-300 shadow-2xl">
              <GiPillDrop />
            </div>
            <p className="text-[crimson] font-butler uppercase">Unique</p>
          </div>
          <video
            className="w-full h-full object-cover rounded-2xl"
            autoPlay
            loop
            muted
          >
            <source
              src="https://www.pexels.com/download/video/36171916/"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
        </motion.div>
        <div className="rounded-2xl bg-[crimson] w-full h-[20%] flex flex-row items-center">
          <div>
            <p className="text-amber-300 font-moglite text-8xl letter-spacing-[0.2em] p-3">
              DESIGN
            </p>
            <p className="text-amber-300 font-moglite text-1xl p-3">
              Unique Design Solutions Tailored to Your Vision
            </p>
          </div>
          <div className="flex items-center justify-center p-5 bg-amber-300 rounded-full text-5xl text-[crimson] ml-auto mr-10 animate-spin [animation-duration:3s]">
            <FaAsterisk />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ScreenTwo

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
    <div className="flex flex-col lg:flex-row w-screen min-h-screen p-3 lg:p-4 lg:pl-16 gap-4 bg-[#0c1b3a]">
      {/* LEFT COLUMN */}
      <div className="w-full lg:w-[60%] flex flex-col gap-4">
        {/* HERO CARD */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="relative overflow-hidden rounded-2xl h-[55vh] lg:h-[50vh]"
        >
          <motion.div
            initial={{ scale: 1.15 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full"
          >
            <Image
              src="/img/model01.webp"
              alt="Interactive Experiences"
              fill
              className="object-cover"
            />
          </motion.div>

          <div className="absolute inset-0 z-20 p-5 lg:p-[5%] flex flex-col justify-start">
            <p className="font-moglite uppercase text-amber-300 leading-[0.9] text-[12vw] lg:text-[5vw] max-w-[90%]">
              Interactive Experiences
            </p>

            <p className="font-moglite text-amber-300 mt-4 text-[4vw] lg:text-[1.5vw] max-w-[90%] lg:max-w-[60%]">
              Modern interfaces with fluid animations and immersive
              interactions.
            </p>
          </div>
        </motion.div>

        {/* SECOND ROW */}
        <div className="flex flex-col lg:flex-row gap-4">
          {/* SPINNING CARD */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.2 }}
            className="relative overflow-hidden rounded-2xl w-full lg:w-1/3 h-[35vh] lg:h-auto"
          >
            <Image
              src="/img/model04.webp"
              alt="Creative Frontend Developer"
              fill
              className="object-cover"
            />

            <div className="absolute inset-0 flex items-center justify-center z-20">
              <div className="relative w-[180px] h-[180px] lg:w-[250px] lg:h-[250px] animate-spin [animation-duration:12s]">
                {'CREATIVE FRONTEND DEVELOPER • '.split('').map((char, i) => (
                  <span
                    key={i}
                    className="absolute left-1/2 top-1/2 text-[0.7rem] lg:text-[0.8rem] font-bold text-amber-300"
                    style={{
                      transform: `
                          rotate(${i * 12}deg)
                          translateY(-85px)
                        `,
                      transformOrigin: '0 85px',
                    }}
                  >
                    {char}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* AVAILABLE CARD */}
          <div className="relative overflow-hidden rounded-2xl w-full lg:w-2/3 h-[45vh]">
            <Image
              src="/img/model06.webp"
              alt="Available for Projects"
              fill
              className="object-cover"
            />

            <div className="absolute inset-0 z-20 flex flex-col justify-between p-5">
              <p className="font-moglite uppercase text-[crimson] text-3xl lg:text-5xl leading-[0.9] max-w-[70%] lg:max-w-[35%]">
                Available for creative frontend projects.
              </p>

              <div className="flex justify-end">
                <a
                  href="#contact"
                  className="bg-[crimson] text-amber-300 rounded-2xl px-8 py-4 font-moglite uppercase hover:opacity-90 transition"
                >
                  Learn More
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN */}
      <div className="w-full lg:w-[40%] flex flex-col gap-4">
        {/* VIDEO CARD */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.5 }}
          className="relative overflow-hidden rounded-2xl h-[50vh] lg:h-[80%]"
        >
          <div className="absolute top-[5%] left-[5%] w-[90%] z-20 flex justify-between items-center">
            <div className="p-5 lg:p-[2vw] xl:p-7 rounded-full bg-[crimson] text-amber-300 shadow-2xl text-3xl xl:text-5xl lg:text-[4vw]">
              <GiPillDrop />
            </div>

            <p className="text-[crimson] font-butler uppercase text-4xl lg:text-[4vw]">
              Unique
            </p>
          </div>

          <video className="w-full h-full object-cover" autoPlay loop muted>
            <source
              src="https://www.pexels.com/download/video/36171916/"
              type="video/mp4"
            />
          </video>
        </motion.div>

        {/* DESIGN BANNER */}
        <div className="rounded-2xl bg-[crimson] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 p-5">
          <div>
            <p className="text-amber-300 font-moglite text-5xl lg:text-[5vw] leading-none">
              DESIGN
            </p>

            <p className="text-amber-300 font-moglite text-sm lg:text-[1.5vw] mt-3">
              Unique Design Solutions Tailored to Your Vision
            </p>
          </div>

          <div className="flex items-center justify-center p-5 bg-amber-300 rounded-full text-4xl lg:text-5xl text-[crimson] animate-spin [animation-duration:3s] self-end lg:self-auto">
            <FaAsterisk />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ScreenTwo

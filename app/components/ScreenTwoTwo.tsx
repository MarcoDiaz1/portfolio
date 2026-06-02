'use client'

import React from 'react'
import Image from 'next/image'
import { FaGlobe } from 'react-icons/fa6'
import { motion } from 'framer-motion'

const ScreenTwoTwo = () => {
  const cards = [
    {
      id: '01',
      title: 'Creative Direction',
      description:
        'Visual identity, motion language and immersive layouts crafted to create memorable digital experiences.',
      image: '/img/model07.jpg',
      startAsImage: true,
    },
    {
      id: '02',
      title: 'Interactive Experiences',
      description:
        'Scroll storytelling, cinematic animations and immersive digital motion.',
      image: '/img/model06.webp',
    },
    {
      id: '03',
      title: 'Frontend Development',
      description:
        'Modern interfaces built with React, Next.js and fluid interactions focused on performance.',
      image: '/img/model05.webp',
    },
    {
      id: '04',
      title: 'Fullstack Solutions',
      description:
        'Scalable backend architecture, APIs and seamless frontend integration for complete products.',
      image: '/img/model04.webp',
    },
  ]

  return (
    <div className="w-screen min-h-screen bg-black">
      {/* DESKTOP */}
      <div className="hidden lg:flex">
        <div className="h-screen w-[95vw] flex border-2 border-white border-solid ml-[3.5vw] lg:ml-[6vw] bg-black">
          <div className="h-screen w-[20%] flex items-center justify-end relative group overflow-hidden">
            <p className="font-resolide [writing-mode:sideways-lr] text-9xl lg:text-[6vw] mr-10 z-10 transition-all duration-700 text-white">
              FULL STACK
            </p>

            <div className="absolute inset-0 z-0 flex flex-col justify-around overflow-hidden  font-resolide text-[6vw] text-white/5">
              <div className="marquee-left">
                <span>CREATIVE CREATIVE CREATIVE CREATIVE</span>
              </div>

              <div className="marquee-right">
                <span>DEVELOPER DEVELOPER DEVELOPER</span>
              </div>

              <div className="marquee-left">
                <span>INTERACTIVE INTERACTIVE INTERACTIVE</span>
              </div>
            </div>
          </div>

          <div className="flex h-screen w-full">
            {cards.map((card) => (
              <div
                key={card.id}
                className={`
              group
              h-screen
              ${card.startAsImage ? 'w-[35%]' : 'w-[20%] hover:w-[35%]'}
              transition-[width]
              duration-700
              ease-[cubic-bezier(0.22,1,0.36,1)]
              border-l-2
              border-white
              border-solid
              relative
              overflow-hidden
            `}
              >
                {/* DEFAULT TYPOGRAPHY LAYER */}
                <div
                  className={`
                absolute inset-0 z-20
                p-[1vw]
                flex flex-col items-end
                transition-all duration-500
                ${
                  card.startAsImage
                    ? 'opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100'
                    : 'group-hover:opacity-0 group-hover:scale-95'
                }
              `}
                >
                  <div className="h-2/3 w-full border-b-8 border-[crimson] border-dotted flex items-end">
                    <p className="font-mayonaise text-[14vw] leading-none text-white/10">
                      {card.id}
                    </p>
                  </div>

                  <div className="h-1/3 w-full flex items-end justify-end">
                    <p className="font-resolide text-white text-2xl text-right">
                      {card.title}
                    </p>
                  </div>
                </div>

                {/* HOVER IMAGE LAYER */}
                <div
                  className={`
          absolute inset-0
          transition-all duration-700 delay-200
          ${
            card.startAsImage
              ? 'opacity-100 scale-100 group-hover:opacity-0 group-hover:scale-105'
              : 'opacity-0 scale-105 group-hover:opacity-100 group-hover:scale-100'
          }
        `}
                >
                  {/* IMAGE */}
                  <Image
                    src={card.image}
                    alt={card.title}
                    className="
                  absolute inset-0
                  w-full h-full
                  object-cover
                "
                    width={1200}
                    height={800}
                  />

                  {/* OVERLAY */}
                  <div
                    className="
                  absolute inset-0
                  bg-gradient-to-t
                  from-black/90
                  via-black/20
                  to-transparent
                "
                  />

                  {/* BACKGROUND NUMBER */}
                  <p
                    className="
                  absolute
                  bottom-[-2vw]
                  left-[-1vw]
                  text-[20vw]
                  leading-none
                  text-white/10
                  font-mayonaise
                  z-10
                "
                  >
                    {card.id}
                  </p>

                  {/* CONTENT */}
                  <div
                    className="
                  absolute
                  bottom-10
                  right-10
                  z-20
                  flex
                  flex-col
                  items-end
                  text-right
                "
                  >
                    <p
                      className="
                    font-resolide
                    text-white
                    text-3xl
                    tracking-wide
                  "
                    >
                      {card.title}
                    </p>

                    <p
                      className="
                    text-white/70
                    mt-4
                    max-w-[280px]
                    leading-relaxed
                  "
                    >
                      {card.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MOBILE */}
      <div className="lg:hidden">
        {cards.map((card) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="
      relative
      h-[70vh]
      rounded-3xl
      overflow-hidden
    "
          >
            <Image
              src={card.image}
              alt={card.title}
              fill
              className="object-cover"
            />

            <div
              className="
        absolute inset-0
        bg-gradient-to-t
        from-black
        via-black/40
        to-transparent
      "
            />

            <p
              className="
        absolute
        top-4
        left-4
        text-white/20
        text-7xl
        font-mayonaise
      "
            >
              {card.id}
            </p>

            <div className="absolute bottom-6 left-6 right-6 z-10">
              <p className="text-white text-3xl font-resolide">{card.title}</p>

              <p className="text-white/70 mt-4 leading-relaxed">
                {card.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default ScreenTwoTwo

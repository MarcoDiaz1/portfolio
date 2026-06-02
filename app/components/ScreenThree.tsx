'use client'

import React, { useState } from 'react'
import Image from 'next/image'

const ScreenThree = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      setLoading(true)

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
        }),
      })

      const data = await res.json()

      if (data.success) {
        setSuccess(true)

        setName('')
        setEmail('')
        setSubject('')
        setMessage('')
      } else {
        alert('Failed to send message.')
      }
    } catch (error) {
      alert('An error occurred while sending the message.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section
      className="
        relative
        w-screen
        min-h-screen
        bg-[#08153a]
        overflow-hidden
        flex
        flex-col
        lg:flex-row
      "
    >
      {/* LEFT SIDE */}
      <div
        className="
          relative
          w-full
          lg:w-[45%]
          h-[40vh]
          lg:h-screen
          flex
          items-center
          justify-center
          overflow-hidden
        "
      >
        {/* GLOW */}
        <div
          className="
            absolute
            w-[350px]
            h-[350px]
            lg:w-[700px]
            lg:h-[700px]
            bg-purple-500/20
            blur-3xl
            rounded-full
          "
        />

        {/* BACK PHONE */}
        <Image
          src="/img/cel01.png"
          alt="Phone Mockup"
          width={1200}
          height={1200}
          className="
            absolute
            w-[55%]
            lg:w-[70%]
            object-contain
            left-[5%]
            top-[15%]
            lg:top-[20%]
            rotate-[-20deg]
            opacity-70
            z-10
            phoneOne
          "
        />

        {/* FRONT PHONE */}
        <Image
          src="/img/cel02.png"
          alt="Phone Mockup"
          width={1200}
          height={1200}
          className="
            absolute
            w-[45%]
            lg:w-[55%]
            object-contain
            right-[2%]
            lg:right-[-10%]
            top-[5%]
            lg:top-[8%]
            z-20
            phoneTwo
          "
        />
      </div>

      {/* RIGHT SIDE */}
      <div
        className="
          relative
          z-30
          w-full
          lg:w-[55%]
          md:ml-0
          bg-white
          shadow-xl/30
          px-6
          lg:px-[5vw]
          py-16
          lg:py-0
          flex
          flex-col
          justify-center
        "
      >
        {/* HEADING */}
        <div className="mb-12 lg:mb-16">
          <h2
            className="
              text-[14vw]
              md:text-[8vw]
              lg:text-[6vw]
              leading-[0.9]
              uppercase
              font-butler
              text-black
              max-w-[700px]
            "
          >
            Design that matters
          </h2>

          <p
            className="
              text-black/60
              mt-6
              text-base
              lg:text-lg
              max-w-[500px]
            "
          >
            Building immersive experiences through motion, interaction and
            modern design systems.
          </p>
        </div>

        {/* SUCCESS */}
        {success ? (
          <div className="mb-8 p-4 bg-green-100 text-green-800 rounded-xl">
            Message sent successfully!
          </div>
        ) : (
          <form
            className="
              flex
              flex-col
              gap-6
              lg:gap-8
              max-w-[700px]
            "
            onSubmit={handleSubmit}
          >
            {/* ROW */}
            <div className="flex flex-col lg:flex-row gap-6">
              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="
                  w-full
                  lg:w-1/2
                  bg-white
                  text-black
                  px-5
                  py-4
                  lg:px-6
                  lg:py-5
                  outline-none
                  border-black
                  border-2
                "
              />

              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="
                  w-full
                  lg:w-1/2
                  bg-white
                  text-black
                  px-5
                  py-4
                  lg:px-6
                  lg:py-5
                  outline-none
                  border-black
                  border-2
                "
              />
            </div>

            {/* SUBJECT */}
            <input
              type="text"
              placeholder="Subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="
                w-full
                bg-white
                text-black
                px-5
                py-4
                lg:px-6
                lg:py-5
                outline-none
                border-black
                border-2
              "
            />

            {/* MESSAGE */}
            <textarea
              placeholder="Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={6}
              className="
                w-full
                bg-white
                text-black
                px-5
                py-4
                lg:px-6
                lg:py-5
                outline-none
                border-black
                border-2
                resize-none
              "
            />

            {/* BUTTON */}
            <button
              disabled={loading}
              className="
                w-full
                lg:w-fit
                px-10
                lg:px-16
                py-5
                bg-[#ffbf47]
                text-black
                uppercase
                tracking-widest
                transition-all
                duration-500
                font-bold
                hover:scale-105
                disabled:opacity-50
                disabled:cursor-not-allowed
              "
            >
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

export default ScreenThree

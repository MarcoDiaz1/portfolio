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
        body: JSON.stringify({ name, email, subject, message }),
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
    <section className="relative w-screen h-screen bg-[#08153a] overflow-hidden flex">
      {/* LEFT SIDE */}
      <div className="relative w-[45%] h-full flex items-center justify-center">
        {/* Glow */}
        <div className="absolute w-[700px] h-[700px] bg-purple-500/20 blur-3xl rounded-full" />

        {/* Back phone */}
        <Image
          src="/img/cel01.png"
          alt=""
          width={1200}
          height={1200}
          className="
            absolute
            w-[70%]
            object-contain
            left-[5%]
            top-[20%]
            rotate-[-25deg]
            opacity-70
            z-10
            phoneOne
          "
        />

        {/* Front phone */}
        <Image
          src="/img/cel02.png"
          alt=""
          width={1200}
          height={1200}
          className="
            absolute
            w-[55%]
            object-contain
            right-[-10%]
            top-[8%]
            z-20
            phoneTwo
          "
        />
      </div>

      {/* RIGHT SIDE */}
      <div className="h-full flex flex-col justify-center px-[5vw] relative z-30 bg-white w-1/2 ml-[5vw] shadow-xl/30 ">
        <div className="mb-16">
          <h2
            className="
              text-[6vw]
              leading-[0.9]
              uppercase
              font-butler
              text-black  
              max-w-[700px]
            "
          >
            Design that matters
          </h2>

          <p className="text-black/60 mt-6 text-lg max-w-[500px]">
            Building immersive experiences through motion, interaction and
            modern design systems.
          </p>
        </div>
        {success ? (
          <div className="mb-8 p-4 bg-green-100 text-green-800 rounded">
            Message sent successfully!
          </div>
        ) : (
          <form
            className="flex flex-col gap-8 max-w-[700px]"
            onSubmit={handleSubmit}
          >
            {/* Row */}
            <div className="flex gap-6">
              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="
                w-1/2
                bg-white
                text-black
                px-6
                py-5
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
                w-1/2
                bg-white
                text-black
                px-6
                py-5
                outline-none
                border-black
                border-2
              "
              />
            </div>

            <input
              type="text"
              placeholder="Subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="
              w-full
              bg-white
              text-black
              px-6
              py-5
              outline-none
              border-black
              border-2
            "
            />

            <textarea
              placeholder="Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={6}
              className="
              w-full
              bg-white
              text-black
              px-6
              py-5
              outline-none
              border-black
              border-2
              resize-none
            "
            />

            <button
              disabled={loading}
              className="
                w-fit
                px-16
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

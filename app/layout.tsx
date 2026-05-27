import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { MdOutlineContactEmergency } from 'react-icons/md'
import { HiMiniSquaresPlus } from 'react-icons/hi2'
import { ImHome } from 'react-icons/im'

import './globals.css'
import FloatingMenu from './components/FloatingMenu'

export const jhc = localFont({
  src: './resources/fonts/JHC.woff2', // Path relative to this file
  variable: '--font-jhc', // CSS variable name for Tailwind
  display: 'swap', // Improves performance
})

export const butler = localFont({
  src: './resources/fonts/Butler.woff2', // Path relative to this file
  variable: '--font-butler', // CSS variable name for Tailwind
  display: 'swap', // Improves performance
})

export const blesh = localFont({
  src: './resources/fonts/blesh.woff2', // Path relative to this file
  variable: '--font-blesh', // CSS variable name for Tailwind
  display: 'swap', // Improves performance
})

export const mayonaise = localFont({
  src: './resources/fonts/mayonice.woff2', // Path relative to this file
  variable: '--font-mayonaise', // CSS variable name for Tailwind
  display: 'swap', // Improves performance
})

export const moglite = localFont({
  src: './resources/fonts/moglite.woff2', // Path relative to this file
  variable: '--font-moglite', // CSS variable name for Tailwind
  display: 'swap', // Improves performance
})

export const resolide = localFont({
  src: './resources/fonts/resolide.woff2', // Path relative to this file
  variable: '--font-resolide', // CSS variable name for Tailwind
  display: 'swap', // Improves performance
})

export const metadata: Metadata = {
  title: 'Eric Haller Portfolio',
  description: 'Fueled by coffee and creativity',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${jhc.variable} ${butler.variable} ${blesh.variable} ${mayonaise.variable} ${resolide.variable} h-full antialiased relative`}
    >
      <body className="min-h-full">
        <FloatingMenu />
        <main className="h-screen overflow-y-auto snap-y snap-mandatory scroll-smooth bg-[#14213d] overflow-x-hidden">
          {children}
        </main>
      </body>
    </html>
  )
}

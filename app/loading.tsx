'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

const gifs = [
  "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3eDZ1d2NtNnFycGk1bm9xYjdxbzR1YTVsa3U4YzNycm9qMHNuamZsZSZlcD12MV9naWZzX3JlbGF0ZWQmY3Q9Zw/tH9jzrVljAHB1UCCpJ/giphy.gif",
  "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExeWlrNzhram1sNTVyMDE2eXpwN2pmdzZ5NjZrY3J0b3FlaGE4OGVwZSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/CVrPwH916t3ASL0Ff1/giphy.gif",
  "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3MGdqYWpjd3poNWZ5bWk1bzFqcHZicHF1ZTRhZ29yNXNoMWcxNXhlOCZlcD12MV9naWZzX3JlbGF0ZWQmY3Q9Zw/T5V9SaaLQQHhw9fckE/giphy.gif",
  "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3dTFoN2M4OW4ycDVxMHpnYjAxdmw2aGRrcjB3NndpYjFocHF2d25jMSZlcD12MV9naWZzX3JlbGF0ZWQmY3Q9Zw/NZGyycaxuqqahs5i0v/giphy.gif",
]

const bootMessages = [
  "Initializing BIOS...",
  "Checking memory...",
  "Detecting hardware...",
  "Loading kernel...",
  "Mounting file systems...",
  "Starting system services...",
  "Initializing network interfaces...",
  "Loading user environment...",
  "Applying system policies...",
  "Launching RakshitOS..."
]

const asciiArt = `
 ____            _        _     _ _    ___  ____  
|  _ \\ __ _  ___| | _____| |__ (_) |_ / _ \\/ ___| 
| |_) / _\` |/ __| |/ / __| '_ \\| | __| | | \\___ \\ 
|  _ < (_| | (__|   <\\__ \\ | | | | |_| |_| |___) |
|_| \\_\\__,_|\\___|_|\\_\\___/_| |_|_|\\__|\\___/|____/ 
                                                   
`

export default function Loading() {
  const [currentGif, setCurrentGif] = useState(0)
  const [currentText, setCurrentText] = useState(0)
  const [progress, setProgress] = useState(0)
  const [showAscii, setShowAscii] = useState(false)

  useEffect(() => {
    const gifInterval = setInterval(() => {
      setCurrentGif((prev) => (prev + 1) % gifs.length)
    }, 2000) // Increased from 3000 to 4000ms

    const textInterval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % bootMessages.length)
    }, 2000)

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          setShowAscii(true)
          return 100
        }
        return prev + 1
      })
    }, 100)

    return () => {
      clearInterval(gifInterval)
      clearInterval(textInterval)
      clearInterval(progressInterval)
    }
  }, [])

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono flex flex-col items-center justify-center p-4 overflow-hidden">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=VT323&display=swap');
        body {
          font-family: 'VT323', monospace;
        }
        .crt::before {
          content: " ";
          display: block;
          position: absolute;
          top: 0;
          left: 0;
          bottom: 0;
          right: 0;
          background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06));
          z-index: 2;
          background-size: 100% 2px, 3px 100%;
          pointer-events: none;
        }
        .flicker {
          animation: flicker 0.15s infinite;
        }
        @keyframes flicker {
          0% {opacity: 0.27861}
          5% {opacity: 0.34769}
          10% {opacity: 0.23604}
          15% {opacity: 0.90626}
          20% {opacity: 0.18128}
          25% {opacity: 0.83891}
          30% {opacity: 0.65583}
          35% {opacity: 0.67807}
          40% {opacity: 0.26559}
          45% {opacity: 0.84693}
          50% {opacity: 0.96019}
          55% {opacity: 0.08594}
          60% {opacity: 0.20313}
          65% {opacity: 0.71988}
          70% {opacity: 0.53455}
          75% {opacity: 0.37288}
          80% {opacity: 0.71428}
          85% {opacity: 0.70419}
          90% {opacity: 0.7003}
          95% {opacity: 0.36108}
          100% {opacity: 0.24387}
        }
      `}</style>
      <div className="w-full max-w-2xl crt">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold mb-2 flicker">RakshitOS v1.0</h1>
          <p className="text-xl">Booting System...</p>
        </motion.div>

        <div className="border-2 border-green-500 p-4 rounded-lg mb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentGif}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }} // Reduced from 0.5 to 0.2
              className="relative w-full h-64"
            >
              <Image
                src={gifs[currentGif]}
                alt="Loading animation"
                fill
                style={{ objectFit: 'contain' }}
                className="rounded"
                unoptimized
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mb-4">
          <div className="h-2 bg-green-900 rounded-full">
            <motion.div
              className="h-full bg-green-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <div className="mt-2 text-right">{progress}%</div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentText}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="h-8 text-center"
          >
            {bootMessages[currentText]}
          </motion.div>
        </AnimatePresence>

        {showAscii && (
          <motion.pre
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-xs mt-8 text-center"
          >
            {asciiArt}
          </motion.pre>
        )}

        <div className="mt-8 text-xs text-center flicker">
          <p>Press F8 to enter Safe Mode</p>
          <p className="mt-2">© 2023 RakshitTech Inc. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}


import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const roles = [
  'ML Systems Engineer',
  'AI Researcher',
  'Data Scientist',
  'Problem Solver',
]

function TypingText() {
  const [idx, setIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = roles[idx]
    let timeout

    if (!deleting && displayed.length < word.length) {
      timeout = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 80)
    } else if (!deleting && displayed.length === word.length) {
      timeout = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setIdx((i) => (i + 1) % roles.length)
    }

    return () => clearTimeout(timeout)
  }, [displayed, deleting, idx])

  return (
    <span className="text-teal">
      {displayed}
      <span className="blink">|</span>
    </span>
  )
}

function GlowOrb({ x, y, color, size }) {
  return (
    <div
      className="absolute rounded-full blur-[120px] pointer-events-none"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        background: color,
        transform: 'translate(-50%, -50%)',
      }}
    />
  )
}

const stats = [
  { value: '3×', label: 'Hackathon\nWinner' },
  { value: 'IIT\nMadras', label: 'BS Data\nScience' },
  { value: 'VIT', label: 'B.Tech\nCS Core' },
  { value: '~12.9k', label: 'JEE Adv\nAIR' },
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden grid-bg"
    >
      {/* Background orbs */}
      <GlowOrb x={15} y={30} color="rgba(94,234,212,0.06)" size="600px" />
      <GlowOrb x={85} y={70} color="rgba(245,158,11,0.05)" size="500px" />
      <GlowOrb x={50} y={50} color="rgba(147,197,253,0.03)" size="800px" />

      {/* Scanline */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
        <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-teal to-transparent animate-scan" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-24 pb-16">
        <div className="grid lg:grid-cols-[1fr_auto] gap-16 items-center">
          {/* Left - Main content */}
          <div>
            {/* Label */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="flex items-center gap-3 mb-8"
            >
              <span className="section-label">Available for opportunities</span>
              <span className="w-2 h-2 rounded-full bg-teal animate-pulse-slow" />
            </motion.div>

            {/* Name — hero-scale */}
            <div className="mb-3 overflow-hidden">
              <motion.h1
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-800 text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-none tracking-tight text-text"
              >
                Arhaansh
              </motion.h1>
            </div>
            <div className="overflow-hidden mb-8">
              <motion.h1
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-800 text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-none tracking-tight gradient-text"
              >
                Jhingan
              </motion.h1>
            </div>

            {/* Tagline — one step smaller */}
            <div className="overflow-hidden mb-10">
              <motion.h2
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.55, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-600 text-2xl sm:text-3xl lg:text-4xl xl:text-5xl leading-tight tracking-tight text-muted"
              >
                Building{' '}
                <span className="text-text">Intelligent</span>{' '}
                Systems
              </motion.h2>
            </div>

            {/* Subline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="font-body text-lg text-muted max-w-xl leading-relaxed mb-4"
            >
              At the intersection of data and decision-making.
              CS @ VIT Vellore · Data Science @ IIT Madras.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85 }}
              className="font-body text-base text-muted mb-10"
            >
              <TypingText />
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <button
                onClick={() => document.querySelector('#research').scrollIntoView({ behavior: 'smooth' })}
                className="group relative px-7 py-3.5 bg-teal text-bg font-display font-600 text-sm rounded overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(94,234,212,0.4)]"
              >
                <span className="relative z-10">View Research</span>
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>
              <button
                onClick={() => document.querySelector('#projects').scrollIntoView({ behavior: 'smooth' })}
                className="px-7 py-3.5 border border-border text-muted font-display font-500 text-sm rounded hover:border-teal/50 hover:text-text transition-all duration-300"
              >
                Explore Projects
              </button>
            </motion.div>
          </div>

          {/* Right - Stats grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:grid grid-cols-2 gap-px bg-border rounded-lg overflow-hidden border border-border"
          >
            {stats.map((s, i) => (
              <motion.div
                key={s.value}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="bg-surface p-8 flex flex-col gap-1 hover:bg-elevated transition-colors group"
              >
                <span className="font-display font-700 text-2xl text-text group-hover:text-teal transition-colors whitespace-pre-line leading-tight">
                  {s.value}
                </span>
                <span className="font-mono text-xs text-faint whitespace-pre-line leading-tight">
                  {s.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="section-label opacity-50">scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="w-px h-8 bg-gradient-to-b from-teal/50 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  )
}

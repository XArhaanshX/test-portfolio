import React from 'react'
import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
}

const achievements = [
  {
    title: 'Hackathon Winner',
    detail: '3× consecutive wins across distinct domains — computer vision, NLP, and data analytics tracks.',
    badge: '3×',
    color: '#5EEAD4',
    note: 'Solving novel problems under 24–48hr constraints',
  },
  {
    title: 'Innovator Spotlight',
    detail: 'Recognized by IIT Madras for the Churn Detection project — selected from a competitive cohort of data science students for real-world applicability.',
    badge: 'IIT',
    color: '#F59E0B',
    note: 'IIT Madras · BS Data Science Program',
  },
  {
    title: 'JEE Advanced Qualifier',
    detail: 'Achieved All India Rank ~12,900 in JEE Advanced — placing in the top percentile of India\'s most selective engineering entrance examination with 1.5M+ candidates.',
    badge: 'AIR',
    color: '#93C5FD',
    note: '~12.9k · 1.5M+ candidates',
  },
  {
    title: 'Dual Degree Scholar',
    detail: 'Simultaneously pursuing B.Tech CS at VIT Vellore (Category 1 — highest merit tier) and BS Data Science at IIT Madras — maintaining both with strong academic standing.',
    badge: '2×',
    color: '#C084FC',
    note: 'VIT Vellore · IIT Madras',
  },
]

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-16">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="section-label block mb-5"
          >
            // achievements
          </motion.span>
          <motion.h2
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="font-display font-700 text-4xl lg:text-5xl text-text"
          >
            Recognition
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {achievements.map((a, i) => (
            <motion.div
              key={a.title}
              variants={fadeUp}
              custom={i + 2}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass rounded-xl p-8 group hover:border-opacity-60 transition-all duration-300 flex gap-6"
              style={{ '--accent': a.color }}
            >
              {/* Badge */}
              <div
                className="flex-shrink-0 w-16 h-16 rounded-lg flex items-center justify-center font-display font-800 text-lg"
                style={{
                  background: `${a.color}12`,
                  border: `1px solid ${a.color}30`,
                  color: a.color,
                }}
              >
                {a.badge}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <h3 className="font-display font-700 text-text text-base mb-2 group-hover:text-white transition-colors">
                  {a.title}
                </h3>
                <p className="font-body text-xs text-muted leading-relaxed mb-3">{a.detail}</p>
                <span
                  className="font-mono text-xs"
                  style={{ color: a.color }}
                >
                  {a.note}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

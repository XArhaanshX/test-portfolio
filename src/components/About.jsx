import React from 'react'
import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
}

const traits = [
  {
    symbol: '∂',
    title: 'Analytical Depth',
    desc: 'I approach problems by decomposing complexity into measurable components — mapping uncertainty before acting on it.',
  },
  {
    symbol: '∑',
    title: 'Systems Thinking',
    desc: 'I think in feedback loops and dependencies. Every system has leverage points; finding them is the craft.',
  },
  {
    symbol: '→',
    title: 'Research Orientation',
    desc: 'I treat every project as an experiment. Hypothesize, implement, measure, iterate — rigorously.',
  },
  {
    symbol: '∞',
    title: 'Continuous Iteration',
    desc: 'First solutions are hypotheses. I build to learn, then rebuild to be right.',
  },
]

export default function About() {
  return (
    <section id="about" className="relative py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Left */}
          <div>
            <motion.span
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="section-label block mb-5"
            >
              // about
            </motion.span>

            <motion.h2
              variants={fadeUp}
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="font-display font-700 text-4xl lg:text-5xl text-text mb-8 leading-tight"
            >
              I don't just write code.{' '}
              <span className="gradient-text-teal">I engineer outcomes.</span>
            </motion.h2>

            <motion.div
              variants={fadeUp}
              custom={2}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-5 text-muted font-body leading-relaxed"
            >
              <p>
                I'm a Computer Science student at VIT Vellore pursuing a parallel BS in Data Science
                from IIT Madras — two of India's most competitive engineering programs. This dual-track
                wasn't accidental. I wanted rigorous theoretical grounding alongside applied systems thinking.
              </p>
              <p>
                My work sits at the intersection of machine learning research and real-world systems.
                Currently, I'm deep in time series forecasting research — building models that need to
                generalize across volatile patterns, seasonal dependencies, and noisy real-world signals.
              </p>
              <p>
                I'm drawn to problems where the gap between "technically functional" and "actually useful"
                is widest — because that gap is where the real engineering happens.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              custom={3}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-8 flex flex-wrap gap-2"
            >
              {['Python', 'PyTorch', 'Scikit-learn', 'Pandas', 'SQL', 'Git', 'Linux'].map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </motion.div>
          </div>

          {/* Right - Trait cards */}
          <div className="grid grid-cols-2 gap-4">
            {traits.map((t, i) => (
              <motion.div
                key={t.title}
                variants={fadeUp}
                custom={i + 1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="glass rounded-lg p-6 group hover:border-teal/30 transition-all duration-300"
              >
                <div className="font-mono text-3xl text-teal/40 group-hover:text-teal mb-4 transition-colors duration-300 select-none">
                  {t.symbol}
                </div>
                <h3 className="font-display font-600 text-sm text-text mb-2">{t.title}</h3>
                <p className="font-body text-xs text-muted leading-relaxed">{t.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

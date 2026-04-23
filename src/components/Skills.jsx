import React, { useState } from 'react'
import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
}

const categories = [
  {
    id: 'ml',
    label: 'ML / AI',
    color: '#5EEAD4',
    skills: [
      { name: 'PyTorch', depth: 'Advanced' },
      { name: 'Scikit-learn', depth: 'Advanced' },
      { name: 'TensorFlow / Keras', depth: 'Proficient' },
      { name: 'HuggingFace', depth: 'Proficient' },
      { name: 'XGBoost / LightGBM', depth: 'Advanced' },
      { name: 'Time Series (SARIMA, LSTM)', depth: 'Advanced' },
      { name: 'NLP & Transformers', depth: 'Proficient' },
      { name: 'Computer Vision (OpenCV)', depth: 'Proficient' },
      { name: 'SHAP / Explainability', depth: 'Proficient' },
    ],
  },
  {
    id: 'data',
    label: 'Data Engineering',
    color: '#F59E0B',
    skills: [
      { name: 'Python', depth: 'Expert' },
      { name: 'Pandas / NumPy', depth: 'Expert' },
      { name: 'SQL', depth: 'Advanced' },
      { name: 'Feature Engineering', depth: 'Advanced' },
      { name: 'ETL Pipelines', depth: 'Proficient' },
      { name: 'Data Cleaning', depth: 'Advanced' },
      { name: 'Matplotlib / Seaborn', depth: 'Advanced' },
      { name: 'Jupyter / Colab', depth: 'Expert' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Systems',
    color: '#93C5FD',
    skills: [
      { name: 'Git / GitHub', depth: 'Advanced' },
      { name: 'Linux / Bash', depth: 'Proficient' },
      { name: 'Docker (basics)', depth: 'Familiar' },
      { name: 'FastAPI', depth: 'Familiar' },
      { name: 'LaTeX', depth: 'Proficient' },
      { name: 'VS Code', depth: 'Expert' },
      { name: 'Weights & Biases', depth: 'Familiar' },
      { name: 'Notion / Obsidian', depth: 'Proficient' },
    ],
  },
]

const depthColors = {
  Expert: '#5EEAD4',
  Advanced: '#93C5FD',
  Proficient: '#A78BFA',
  Familiar: '#475569',
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('ml')
  const active = categories.find((c) => c.id === activeCategory)

  return (
    <section id="skills" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute bottom-0 right-0 w-[600px] h-[400px] rounded-full blur-[180px]"
          style={{ background: 'rgba(147,197,253,0.03)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="mb-16">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="section-label block mb-5"
          >
            // skills
          </motion.span>
          <motion.h2
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="font-display font-700 text-4xl lg:text-5xl text-text"
          >
            Technical Stack
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-[auto_1fr] gap-8 items-start">
          {/* Category selector */}
          <motion.div
            variants={fadeUp}
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex lg:flex-col gap-3"
          >
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveCategory(c.id)}
                className={`px-5 py-3 rounded-lg text-left font-display font-600 text-sm transition-all duration-300 border ${
                  activeCategory === c.id
                    ? 'border-teal/50 bg-teal/10 text-teal'
                    : 'border-border text-muted hover:border-border/80 hover:text-text'
                }`}
              >
                {c.label}
              </button>
            ))}
          </motion.div>

          {/* Skills grid */}
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="glass rounded-xl p-8"
          >
            <div className="flex items-center gap-3 mb-8">
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: active.color }}
              />
              <h3
                className="font-display font-700 text-lg"
                style={{ color: active.color }}
              >
                {active.label}
              </h3>
              <span className="font-mono text-xs text-faint ml-auto">
                {active.skills.length} technologies
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {active.skills.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-center justify-between p-4 rounded-lg bg-surface border border-border hover:border-border/80 group transition-all"
                >
                  <span className="font-body text-sm text-text group-hover:text-white transition-colors">
                    {skill.name}
                  </span>
                  <span
                    className="font-mono text-xs px-2 py-0.5 rounded"
                    style={{
                      color: depthColors[skill.depth],
                      background: `${depthColors[skill.depth]}15`,
                    }}
                  >
                    {skill.depth}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-4 mt-8 pt-6 border-t border-border">
              <span className="font-mono text-xs text-faint">Depth:</span>
              {Object.entries(depthColors).map(([level, color]) => (
                <div key={level} className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ background: color }} />
                  <span className="font-mono text-xs" style={{ color }}>{level}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

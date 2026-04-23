import React from 'react'
import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
}

const experiences = [
  {
    role: 'Data Engineering Member',
    org: 'Developer Society (DevSoc)',
    location: 'VIT Vellore',
    period: '2023 – Present',
    type: 'Technical',
    color: '#5EEAD4',
    summary:
      'Built and maintained production-grade data preprocessing pipelines serving a 4,000+ participant hackathon ecosystem.',
    points: [
      'Designed end-to-end ETL pipelines processing multi-source, heterogeneous datasets from thousands of concurrent hackathon participants — including submission metadata, evaluation scores, and team registration records.',
      'Implemented robust data cleaning workflows handling missing values, format inconsistencies, and duplicate entries across large-scale tabular datasets with real-world noise characteristics.',
      'Addressed scalability bottlenecks in batch processing; restructured pipelines to handle peak ingestion loads without pipeline stalls or data loss under concurrent write pressure.',
      'Collaborated on data schema design decisions, balancing normalization needs with query performance requirements for real-time leaderboard and analytics features.',
    ],
    tags: ['Python', 'Pandas', 'ETL', 'Data Cleaning', 'Pipeline Design', 'SQL'],
  },
  {
    role: 'Organizing Committee Member',
    org: 'CodeChef-VIT',
    location: 'VIT Vellore',
    period: '2023 – Present',
    type: 'Engineering + Leadership',
    color: '#F59E0B',
    summary:
      'Core organizer for large-scale technical hackathons with 4,000+ participants — operating at the intersection of systems engineering and coordination.',
    points: [
      'Coordinated technical infrastructure requirements for high-concurrency submission systems, ensuring platform stability during peak participation windows.',
      'Designed and enforced evaluation rubrics that balance technical rigor with fair assessment across diverse project categories — from ML systems to full-stack applications.',
      'Managed stakeholder communication across participant teams, sponsoring companies, and faculty — translating technical requirements into actionable logistics.',
      'Developed contingency protocols for system failures, time overruns, and scoring disputes — stress-testing event operations before live deployment.',
    ],
    tags: ['Event Engineering', 'Systems Thinking', 'Coordination', 'Scale Operations'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full blur-[150px]"
          style={{ background: 'rgba(94,234,212,0.03)' }}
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
            // experience
          </motion.span>
          <motion.h2
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="font-display font-700 text-4xl lg:text-5xl text-text"
          >
            Engineering at Scale
          </motion.h2>
          <motion.p
            variants={fadeUp}
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="font-body text-muted mt-3 max-w-xl"
          >
            Real-world exposure to systems that serve thousands of users — not coursework, not simulations.
          </motion.p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.org}
              variants={fadeUp}
              custom={i + 3}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass rounded-xl overflow-hidden"
            >
              {/* Header band */}
              <div
                className="px-8 py-5 border-b border-border"
                style={{ background: `linear-gradient(90deg, ${exp.color}08 0%, transparent 60%)` }}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display font-700 text-lg text-text">{exp.role}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span
                        className="font-mono text-xs font-600"
                        style={{ color: exp.color }}
                      >
                        {exp.org}
                      </span>
                      <span className="text-faint text-xs">·</span>
                      <span className="font-mono text-xs text-faint">{exp.location}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className="font-mono text-xs px-3 py-1 rounded border"
                      style={{ borderColor: `${exp.color}30`, color: exp.color, background: `${exp.color}10` }}
                    >
                      {exp.type}
                    </span>
                    <span className="font-mono text-xs text-faint">{exp.period}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <p className="font-body text-sm text-muted mb-6 italic border-l-2 pl-4"
                  style={{ borderColor: exp.color }}>
                  {exp.summary}
                </p>

                <ul className="space-y-3">
                  {exp.points.map((pt, j) => (
                    <li key={j} className="flex gap-3">
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: exp.color }}
                      />
                      <p className="font-body text-sm text-muted leading-relaxed">{pt}</p>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-border">
                  {exp.tags.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
}

const projects = [
  {
    id: 'fatigue',
    number: '01',
    title: 'Fatigue Detection System',
    category: 'Computer Vision · Real-time AI',
    tagline: 'Preventing accidents before they happen.',
    problem:
      'Driver fatigue accounts for ~20% of road accidents. The challenge: build a real-time detection system that operates reliably under varying lighting, head angles, and camera qualities — without specialized hardware.',
    approach:
      'Built a multi-signal detection pipeline combining facial landmark extraction (68-point model) with Eye Aspect Ratio (EAR) and Mouth Aspect Ratio (MAR) metrics. A sliding-window temporal classifier tracks blink duration and PERCLOS (percentage eye closure) as fatigue proxies. The system issues graduated alerts — visual warnings escalating to auditory alarms — before full impairment is reached.',
    tech: ['OpenCV', 'dlib', 'Python', 'MediaPipe', 'NumPy', 'Tkinter'],
    outcome:
      'Achieved real-time inference at 30+ FPS on CPU. Sub-2-second latency from fatigue onset to alert trigger. Tested across 5 subjects under controlled lighting variation.',
    impact: 'Real-time · CPU-efficient · Sub-2s alert latency',
    color: '#5EEAD4',
  },
  {
    id: 'authorship',
    number: '02',
    title: 'Authorship Classification & Style Transfer',
    category: 'NLP · Style Analysis',
    tagline: 'Style is a fingerprint. Can it be forged?',
    problem:
      'Writing style is a high-dimensional signal — sentence rhythm, vocabulary distribution, syntactic preferences, and punctuation patterns all contribute. The question: can a model learn these signals well enough to both classify authorship and perform style transfer between writers?',
    approach:
      'Phase 1: Authorship classification using TF-IDF + character n-gram features with ensemble classifiers, later replaced by fine-tuned BERT for contextual embeddings. Phase 2: Style transfer framed as a sequence-to-sequence task — a transformer encoder-decoder trained to map content from one authorial register to another while preserving semantic content. Evaluated on paraphrase quality (BLEU/BERTScore) vs style accuracy (classifier confidence).',
    tech: ['Python', 'Transformers', 'HuggingFace', 'NLTK', 'Scikit-learn', 'PyTorch'],
    outcome:
      '91% classification accuracy on 10-author benchmark. Style transfer produced linguistically coherent outputs with measurable stylistic shifts as validated by the authorship classifier.',
    impact: '91% accuracy · Multi-author · Style-preserving transfer',
    color: '#93C5FD',
  },
  {
    id: 'churn',
    number: '03',
    title: 'Customer Churn Detection System',
    category: 'ML · Predictive Analytics',
    tagline: 'Recognized under Innovator Spotlight · IIT Madras.',
    problem:
      'Retaining a customer is 5× cheaper than acquiring one. The problem: churn signals are weak, lagged, and mixed with noise from casual disengagement. A model that flags everyone as churning is useless — precision and recall must be jointly optimized for business value.',
    approach:
      'Engineered behavioral features from transactional data: recency-frequency-monetary (RFM) metrics, engagement trajectory slopes, and support interaction history. Trained gradient-boosted classifiers with careful threshold calibration to maximize F1 on the positive (churn) class. Implemented SHAP values for feature importance visualization — critical for non-technical stakeholder buy-in.',
    tech: ['Python', 'XGBoost', 'SHAP', 'Pandas', 'Matplotlib', 'Scikit-learn'],
    outcome:
      'Achieved high precision-recall balance with interpretable SHAP outputs. Recognized by IIT Madras under the Innovator Spotlight program for practical business impact.',
    impact: 'IIT Madras Recognition · SHAP interpretability · Business-ready',
    color: '#F59E0B',
  },
]

function ProjectCard({ project, isExpanded, onToggle, index }) {
  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="glass rounded-xl overflow-hidden hover:border-opacity-60 transition-all duration-300"
      style={{ '--accent': project.color }}
    >
      {/* Card header */}
      <button
        onClick={onToggle}
        className="w-full text-left p-8 group"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <span
                className="font-mono text-xs"
                style={{ color: project.color }}
              >
                {project.number}
              </span>
              <span className="font-mono text-xs text-faint">{project.category}</span>
            </div>
            <h3 className="font-display font-700 text-xl text-text group-hover:text-white transition-colors mb-2">
              {project.title}
            </h3>
            <p className="font-body text-sm text-muted italic">{project.tagline}</p>
          </div>
          <div
            className={`flex-shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${
              isExpanded
                ? 'border-teal bg-teal/10 rotate-45'
                : 'border-border group-hover:border-teal/50'
            }`}
          >
            <span className="text-teal text-sm">+</span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-4">
          {project.tech.slice(0, 4).map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
          {project.tech.length > 4 && (
            <span className="tag">+{project.tech.length - 4}</span>
          )}
        </div>
      </button>

      {/* Expanded content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div
              className="mx-8 mb-8 p-6 rounded-lg border border-border"
              style={{ background: 'rgba(13,13,26,0.8)' }}
            >
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h4
                    className="font-mono text-xs mb-3 uppercase tracking-widest"
                    style={{ color: project.color }}
                  >
                    Problem
                  </h4>
                  <p className="font-body text-xs text-muted leading-relaxed">{project.problem}</p>
                </div>
                <div>
                  <h4
                    className="font-mono text-xs mb-3 uppercase tracking-widest"
                    style={{ color: project.color }}
                  >
                    Approach
                  </h4>
                  <p className="font-body text-xs text-muted leading-relaxed">{project.approach}</p>
                </div>
                <div>
                  <div className="mb-5">
                    <h4
                      className="font-mono text-xs mb-3 uppercase tracking-widest"
                      style={{ color: project.color }}
                    >
                      Outcome
                    </h4>
                    <p className="font-body text-xs text-muted leading-relaxed">{project.outcome}</p>
                  </div>
                  <div
                    className="px-3 py-2 rounded text-xs font-mono"
                    style={{
                      background: `${project.color}12`,
                      border: `1px solid ${project.color}30`,
                      color: project.color,
                    }}
                  >
                    {project.impact}
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-5 border-t border-border">
                <span className="font-mono text-xs text-faint">Full stack: </span>
                <div className="inline-flex flex-wrap gap-2 mt-2">
                  {project.tech.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Projects() {
  const [expanded, setExpanded] = useState(null)

  return (
    <section id="projects" className="relative py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="section-label block mb-5"
          >
            // projects
          </motion.span>
          <motion.h2
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="font-display font-700 text-4xl lg:text-5xl text-text"
          >
            Selected Work
          </motion.h2>
          <motion.p
            variants={fadeUp}
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="font-body text-muted mt-3 max-w-xl"
          >
            Each project is a case study in applied problem-solving.{' '}
            <span className="text-teal/70">Expand any to see the full breakdown.</span>
          </motion.p>
        </div>

        <div className="flex flex-col gap-4">
          {projects.map((p, i) => (
            <ProjectCard
              key={p.id}
              project={p}
              index={i + 3}
              isExpanded={expanded === p.id}
              onToggle={() => setExpanded(expanded === p.id ? null : p.id)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

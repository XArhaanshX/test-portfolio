import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
}

const phases = [
  {
    id: '01',
    title: 'Problem Formulation',
    content:
      'Electricity demand is non-stationary, multi-seasonal, and highly sensitive to external variables like temperature and calendar effects. Standard regression fails at capturing the long-range temporal dependencies that define real grid behavior. The core challenge: produce sub-24h forecasts that hold under distribution shift.',
  },
  {
    id: '02',
    title: 'Feature Engineering',
    content:
      'Raw timestamped load data tells you little. I engineered cyclic encodings for hour-of-day and day-of-week to preserve continuity at period boundaries, extracted lag features across multiple temporal horizons, and integrated weather covariates. Calendar flags for holidays and weekends captured regime-switching behavior that pure signal features miss.',
  },
  {
    id: '03',
    title: 'Model Experimentation',
    content:
      'Systematic benchmarking across model families: statistical baselines (SARIMA, Holt-Winters), gradient-boosted trees (XGBoost with temporal cross-validation), sequence models (LSTM, Bi-LSTM), and attention-based architectures. Each class captures different inductive biases. Understanding why one underperforms is as valuable as finding one that overfits.',
  },
  {
    id: '04',
    title: 'Evaluation & Insights',
    content:
      'MAPE as primary metric, disaggregated across time-of-day and demand regimes. Key finding: models that perform well during stable weekday demand degrade sharply during peak summer hours — pointing to insufficient tail coverage in training. Currently addressing this with conformal prediction intervals and regime-aware ensembling.',
  },
]

const metrics = [
  { label: 'Primary Metric', value: 'MAPE' },
  { label: 'Horizon', value: '1–24h' },
  { label: 'Status', value: 'Active' },
  { label: 'Target', value: 'Conference' },
]

export default function Research() {
  const [activePhase, setActivePhase] = useState('01')

  return (
    <section id="research" className="relative py-28 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 right-0 w-[500px] h-[500px] rounded-full blur-[150px] -translate-y-1/2"
          style={{ background: 'rgba(245,158,11,0.04)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <div className="mb-16">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="section-label block mb-5"
          >
            // research
          </motion.span>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <motion.div
              variants={fadeUp}
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <h2 className="font-display font-700 text-4xl lg:text-5xl text-text leading-tight mb-3">
                Short-Term Load<br />
                <span className="gradient-text">Forecasting</span>
              </h2>
              <p className="font-mono text-xs text-amber flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber animate-pulse-slow inline-block" />
                Ongoing Research · Preparing for Conference Publication
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              custom={2}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-4 gap-px bg-border rounded overflow-hidden border border-border shrink-0"
            >
              {metrics.map((m) => (
                <div key={m.label} className="bg-surface px-5 py-4 text-center">
                  <div className="font-mono text-xs text-teal font-600">{m.value}</div>
                  <div className="font-mono text-[10px] text-faint mt-1">{m.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Main research card */}
        <motion.div
          variants={fadeUp}
          custom={3}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="glass rounded-xl overflow-hidden border-border/80 mb-8"
        >
          {/* Abstract banner */}
          <div
            className="px-8 py-5 border-b border-border flex items-center justify-between"
            style={{ background: 'linear-gradient(90deg, rgba(245,158,11,0.05) 0%, transparent 100%)' }}
          >
            <div>
              <span className="font-mono text-xs text-amber">Abstract</span>
              <h3 className="font-display font-600 text-text mt-1">
                Temporal Pattern Learning for Electricity Demand Prediction
              </h3>
            </div>
            <div className="hidden md:flex items-center gap-2 font-mono text-xs text-faint">
              <span>Energy Systems</span>
              <span className="text-border">·</span>
              <span>Time Series</span>
              <span className="text-border">·</span>
              <span>Deep Learning</span>
            </div>
          </div>

          <div className="p-8">
            <p className="font-body text-muted leading-relaxed max-w-3xl mb-10">
              This work investigates machine learning approaches to short-term electricity load forecasting
              — predicting grid demand over 1–24 hour horizons. The problem demands models that internalize
              temporal structure (diurnal cycles, weekly seasonality), handle exogenous covariates (temperature,
              humidity), and remain calibrated during distribution shift. Beyond accuracy, this research targets
              real-world deployment constraints: inference latency, model interpretability, and uncertainty quantification.
            </p>

            {/* Phase explorer */}
            <div className="grid lg:grid-cols-[auto_1fr] gap-0 border border-border rounded-lg overflow-hidden">
              {/* Phase selector */}
              <div className="border-b lg:border-b-0 lg:border-r border-border flex lg:flex-col overflow-x-auto lg:overflow-visible">
                {phases.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setActivePhase(p.id)}
                    className={`flex items-center gap-3 px-5 py-4 text-left whitespace-nowrap lg:whitespace-normal transition-all duration-200 border-b lg:border-b last:border-b-0 border-border ${
                      activePhase === p.id
                        ? 'bg-teal/10 border-l-0 lg:border-l-2 lg:border-l-teal text-teal'
                        : 'hover:bg-elevated text-muted'
                    }`}
                  >
                    <span className="font-mono text-xs opacity-50">{p.id}</span>
                    <span className="font-body text-sm">{p.title}</span>
                  </button>
                ))}
              </div>

              {/* Phase content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePhase}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.25 }}
                  className="p-8 bg-surface"
                >
                  <p className="font-body text-muted leading-relaxed">
                    {phases.find((p) => p.id === activePhase)?.content}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Impact & implications */}
        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              icon: '⚡',
              title: 'Energy Optimization',
              desc: 'Accurate forecasts enable dynamic demand-response pricing and reduce spinning reserve costs by up to 15% in operational deployments.',
            },
            {
              icon: '🌐',
              title: 'Grid Stability',
              desc: 'Load imbalances cascade through transmission networks. Sub-4% MAPE forecasts give grid operators a meaningful safety margin in dispatch decisions.',
            },
            {
              icon: '♻️',
              title: 'Renewable Integration',
              desc: 'Better demand forecasting is a prerequisite for high-penetration renewable grids — it determines how much storage and backup capacity is actually needed.',
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              variants={fadeUp}
              custom={i + 4}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass rounded-lg p-6 hover:border-amber/30 transition-all duration-300 group"
            >
              <div className="text-2xl mb-3">{item.icon}</div>
              <h4 className="font-display font-600 text-sm text-text mb-2 group-hover:text-amber transition-colors">
                {item.title}
              </h4>
              <p className="font-body text-xs text-muted leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

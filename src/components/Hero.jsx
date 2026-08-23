import { motion } from 'framer-motion'
import { ArrowRight, Gauge, MapPin, Sparkles } from 'lucide-react'

const STATS = [
  { label: 'Local businesses launched', value: '120+' },
  { label: 'Avg. increase in local leads', value: '3.4x' },
  { label: 'Client retention rate', value: '96%' },
]

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-24 pt-40 sm:pb-32 sm:pt-48">
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-fade bg-grid opacity-70" />
      <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-96 w-96 animate-blob rounded-full bg-cyan-glow/25 blur-[110px]" />
      <div className="pointer-events-none absolute -right-24 top-40 -z-10 h-96 w-96 animate-blob-delay rounded-full bg-ember/20 blur-[110px]" />

      <div className="section relative flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="eyebrow"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Websites for local businesses, done right
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-8 max-w-4xl text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          Website built for local businesses.{' '}
          <span className="gradient-text">Growth.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-2xl text-balance text-base text-white/60 sm:text-lg"
        >
          Magnetic Expansion designs, builds, and maintains high-converting
          websites for local businesses — then makes sure your neighborhood
          actually finds you on Google.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <a href="#contact" className="btn-primary">
            Get a Free Site Audit
            <ArrowRight className="h-4 w-4" />
          </a>
          <a href="#work" className="btn-secondary">
            View Our Work
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-8 flex items-center gap-2 text-xs font-medium text-white/40"
        >
          <MapPin className="h-3.5 w-3.5 text-ember" />
          Built for main streets, service pros, and small teams — not chains
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-20 grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="card px-6 py-6">
              <div className="flex items-center justify-center gap-2 font-display text-3xl font-semibold text-white">
                <Gauge className="hidden h-5 w-5 text-cyan-glow sm:block" />
                {stat.value}
              </div>
              <p className="mt-2 text-xs uppercase tracking-wide text-white/45">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

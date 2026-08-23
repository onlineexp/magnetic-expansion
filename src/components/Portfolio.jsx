import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { getAllCaseStudies } from '../data/caseStudies'

const PROJECTS_CONFIG = [
  { gradient: 'from-cyan-glow/30 via-ink-800 to-ink-900' },
  { gradient: 'from-ember/30 via-ink-800 to-ink-900' },
  { gradient: 'from-cyan-glow/25 via-ink-800 to-ink-900' },
  { gradient: 'from-ember/25 via-ink-800 to-ink-900' },
  { gradient: 'from-cyan-glow/30 via-ink-800 to-ink-900' },
  { gradient: 'from-ember/30 via-ink-800 to-ink-900' },
]

export default function Portfolio() {
  return (
    <section id="work" className="relative py-24 sm:py-32">
      <div className="section">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <span className="eyebrow">Our Work</span>
            <h2 className="section-heading mt-6">
              Real results for <span className="gradient-text">real neighborhoods</span>
            </h2>
            <p className="mt-5 text-white/60">
              A sample of local businesses we've helped launch, redesign, and
              grow. (Case studies below are illustrative placeholders.)
            </p>
          </div>
          <a href="#contact" className="btn-secondary hidden sm:inline-flex">
            Start your project
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {getAllCaseStudies().map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
            >
              <Link
                to={`/case-study/${project.slug}`}
                className="card group flex flex-col overflow-hidden transition-all hover:-translate-y-1.5"
              >
                <div
                  className={`relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br ${PROJECTS_CONFIG[i].gradient}`}
                >
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[length:24px_24px]" />
                  <span className="relative font-display text-2xl font-semibold text-white/40">
                    {project.name.split(' ').map((w) => w[0]).join('').slice(0, 3)}
                  </span>
                  <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-ink-950/60 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>
                <div className="flex-1 p-6">
                  <p className="text-xs font-medium uppercase tracking-wide text-white/40">
                    {project.category}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-white">
                    {project.name}
                  </h3>
                  <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-glow">
                    {project.result}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <a href="#contact" className="btn-secondary mt-10 flex w-full items-center justify-center sm:hidden">
          Start your project
        </a>
      </div>
    </section>
  )
}

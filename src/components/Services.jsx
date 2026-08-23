import { motion } from 'framer-motion'
import { Check, LayoutTemplate, Search, Wrench } from 'lucide-react'

const SERVICES = [
  {
    icon: LayoutTemplate,
    accent: 'cyan',
    title: 'Custom Website Design',
    description:
      'A fast, mobile-first website designed around how your customers actually search, browse, and book — not a recycled template.',
    features: [
      'Hand-built design, no generic templates',
      'Conversion-focused layout & copy guidance',
      'Mobile, tablet & desktop optimized',
      'Launch in as little as 3 weeks',
    ],
  },
  {
    icon: Search,
    accent: 'ember',
    title: 'Local SEO Optimization',
    description:
      "We get your business found on Google Search and Maps by the people already searching for what you offer nearby.",
    features: [
      'Google Business Profile optimization',
      'Local keyword & map-pack targeting',
      'On-page SEO & technical cleanup',
      'Monthly ranking & traffic reports',
    ],
  },
  {
    icon: Wrench,
    accent: 'cyan',
    title: 'Website Maintenance & Support',
    description:
      'Your site stays fast, secure, and up to date — with a real team on standby whenever you need a change made.',
    features: [
      'Uptime monitoring & security patches',
      'Regular backups & software updates',
      'Content edits & small updates included',
      'Priority email & phone support',
    ],
  },
]

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="section">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">What We Do</span>
          <h2 className="section-heading mt-6">
            Everything your local business needs to{' '}
            <span className="gradient-text">win online</span>
          </h2>
          <p className="mt-5 text-white/60">
            Three focused services, built to work together — a website that
            looks great, gets found, and never falls behind.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = service.icon
            const isCyan = service.accent === 'cyan'
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className={`card group relative flex flex-col p-8 hover:-translate-y-1.5 ${
                  isCyan ? 'hover:border-cyan-glow/40 hover:shadow-glow' : 'hover:border-ember/40 hover:shadow-glow-ember'
                }`}
              >
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${
                    isCyan ? 'bg-cyan-glow/10 text-cyan-glow' : 'bg-ember/10 text-ember-light'
                  }`}
                >
                  <Icon className="h-6 w-6" strokeWidth={2} />
                </div>

                <h3 className="mt-6 text-xl font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55">
                  {service.description}
                </p>

                <ul className="mt-6 flex-1 space-y-3">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-white/70">
                      <Check
                        className={`mt-0.5 h-4 w-4 flex-shrink-0 ${
                          isCyan ? 'text-cyan-glow' : 'text-ember-light'
                        }`}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`mt-8 inline-flex items-center gap-1.5 text-sm font-semibold ${
                    isCyan ? 'text-cyan-glow' : 'text-ember-light'
                  }`}
                >
                  Learn more →
                </a>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

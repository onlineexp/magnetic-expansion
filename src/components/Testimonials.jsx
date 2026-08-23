import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'

const TESTIMONIALS = [
  {
    quote:
      "Magnetic Expansion rebuilt our site in three weeks and we started showing up on the first page of Google for 'plumber near me' within a month. Phone hasn't stopped ringing.",
    name: 'Dana Reyes',
    business: 'Owner, Reyes Plumbing & Rooter',
  },
  {
    quote:
      "We'd tried two other agencies before. This is the first team that actually explained what they were doing and why. Our booking requests nearly tripled.",
    name: 'Marcus Whitfield',
    business: 'Founder, Whitfield Home Services',
  },
  {
    quote:
      "The maintenance plan alone is worth it — I never think about the website anymore. It just works, and they answer the phone when I need a quick change.",
    name: 'Priya Nair',
    business: 'Owner, Nair Family Dentistry',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-32">
      <div className="section">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Testimonials</span>
          <h2 className="section-heading mt-6">
            Trusted by owners who'd rather run their business than their website
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="card flex flex-col p-8"
            >
              <Quote className="h-7 w-7 text-ember/60" />
              <div className="mt-4 flex gap-1">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-cyan-glow text-cyan-glow" />
                ))}
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-white/70">
                "{t.quote}"
              </p>
              <div className="mt-6 border-t border-white/10 pt-4">
                <p className="text-sm font-semibold text-white">{t.name}</p>
                <p className="text-xs text-white/45">{t.business}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

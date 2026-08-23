import { motion } from 'framer-motion'
import { Compass, PenTool, Rocket, TrendingUp } from 'lucide-react'

const STEPS = [
  {
    icon: Compass,
    step: '01',
    title: 'Discover',
    description:
      'A quick call to learn your business, customers, and goals. We audit your current site and competitors nearby.',
  },
  {
    icon: PenTool,
    step: '02',
    title: 'Design & Build',
    description:
      'We design a custom site around your brand and build it to load fast and convert visitors into calls and bookings.',
  },
  {
    icon: Rocket,
    step: '03',
    title: 'Launch',
    description:
      'We handle the technical setup — domain, hosting, tracking, and Google Business Profile — then go live.',
  },
  {
    icon: TrendingUp,
    step: '04',
    title: 'Grow & Optimize',
    description:
      'Ongoing SEO, maintenance, and reporting keep your site climbing local rankings long after launch day.',
  },
]

export default function Process() {
  return (
    <section id="process" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full bg-radial-glow opacity-40" />
      <div className="section">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">How It Works</span>
          <h2 className="section-heading mt-6">
            From first call to <span className="gradient-text">first customer</span>
          </h2>
          <p className="mt-5 text-white/60">
            A simple, transparent process — no jargon, no surprises, no
            disappearing after launch.
          </p>
        </div>

        <div className="relative mt-20 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          <div className="pointer-events-none absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent lg:block" />
          {STEPS.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="relative flex flex-col items-start"
              >
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-ink-900 shadow-glow">
                  <Icon className="h-7 w-7 text-cyan-glow" strokeWidth={2} />
                  <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-ember text-[11px] font-bold text-ink-950">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  {item.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'

const FOOTER_LINKS = {
  Services: [
    { label: 'Custom Website Design', href: '#services' },
    { label: 'Local SEO Optimization', href: '#services' },
    { label: 'Maintenance & Support', href: '#services' },
  ],
  Company: [
    { label: 'How It Works', href: '#process' },
    { label: 'Our Work', href: '#work' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
  ],
}

export default function ContactFooter() {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-white/10 bg-ink-900">
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-cyan-glow/15 blur-[110px]" />

      {/* CTA */}
      <div className="section py-24 sm:py-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="mx-auto flex max-w-3xl flex-col items-center rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-10 text-center sm:p-16"
        >
          <span className="eyebrow">Let's Talk</span>
          <h2 className="section-heading mt-6">
            Ready to grow your <span className="gradient-text">local business</span>?
          </h2>
          <p className="mt-5 max-w-xl text-white/60">
            Get a free, no-pressure audit of your current website and a clear
            plan to bring in more local customers.
          </p>
          <form
            action="https://formspree.io/f/mqpzjnvq"
            method="POST"
            className="mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              name="email"
              required
              placeholder="you@yourbusiness.com"
              className="w-full flex-1 rounded-full border border-white/15 bg-white/5 px-5 py-3.5 text-sm text-white placeholder-white/35 outline-none transition-colors focus:border-cyan-glow"
            />
            <button type="submit" className="btn-primary flex-shrink-0">
              Get My Free Audit
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
          <p className="mt-4 text-xs text-white/35">
            No spam. No obligation. Just a straight answer on how to grow.
          </p>
        </motion.div>
      </div>

      {/* Links */}
      <div className="section border-t border-white/10 py-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <a href="#top" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-glow to-ember">
                <span className="font-display text-sm font-bold text-ink-950">ME</span>
              </span>
              <span className="font-display text-lg font-semibold text-white">
                Magnetic Expansion
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-white/50">
              Websites built for local businesses. Growth.
            </p>
          </div>

          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-white">{title}</h4>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/50 transition-colors hover:text-cyan-glow"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="text-sm font-semibold text-white">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm text-white/50">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 flex-shrink-0 text-ember" />
                hello@magneticexpansion.com
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 flex-shrink-0 text-ember" />
                (555) 010-2024
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-ember" />
                Serving local businesses nationwide
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="section flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 text-xs text-white/35 sm:flex-row">
        <p>© {new Date().getFullYear()} Magnetic Expansion. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="transition-colors hover:text-white/60">
            Privacy Policy
          </a>
          <a href="#" className="transition-colors hover:text-white/60">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  )
}

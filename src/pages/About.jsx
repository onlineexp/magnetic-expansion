import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'

export default function About() {
  return (
    <div className="min-h-screen bg-ink-950">
      <main className="section py-24 sm:py-28">
        <div className="mx-auto max-w-2xl">
          <span className="eyebrow">About</span>
          <h1 className="section-heading mt-6">About Magnetic Expansion</h1>
          <p className="mt-6 leading-relaxed text-white/60">
            Magnetic Expansion is operated by Kunal Dey, sole proprietor. We build
            websites for local businesses.
          </p>

          <div className="mt-10 space-y-3 text-sm text-white/60">
            <p className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 flex-shrink-0 text-ember" />
              hello@magneticexpansion.com
            </p>
          </div>

          <Link to="/" className="mt-12 inline-block text-sm text-white/50 transition-colors hover:text-cyan-glow">
            ← Back to home
          </Link>
        </div>
      </main>
    </div>
  )
}

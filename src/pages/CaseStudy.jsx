import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, TrendingUp } from 'lucide-react'
import { getCaseStudyBySlug, getAllCaseStudies } from '../data/caseStudies'

export default function CaseStudy() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const study = getCaseStudyBySlug(slug)
  const allStudies = getAllCaseStudies()

  if (!study) {
    return (
      <div className="min-h-screen bg-ink-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Case Study Not Found</h1>
          <button
            onClick={() => navigate('/')}
            className="btn-primary"
          >
            Back to Home
          </button>
        </div>
      </div>
    )
  }

  const nextStudyIndex = (allStudies.findIndex(s => s.id === study.id) + 1) % allStudies.length
  const nextStudy = allStudies[nextStudyIndex]

  return (
    <div className="bg-ink-950 text-white">
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-ink-950/80 backdrop-blur-lg">
        <div className="section flex h-20 items-center justify-between">
          <button
            onClick={() => navigate('/#work')}
            className="flex items-center gap-2 text-sm font-medium text-white/70 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            All Case Studies
          </button>
          <a href="/#contact" className="btn-primary">
            Start Your Project
          </a>
        </div>
      </header>

      <main className="pt-28 pb-20">
        {/* Hero */}
        <div className="section">
          <div className="mb-8">
            <span className="text-xs font-semibold uppercase tracking-wide text-cyan-glow">
              {study.category}
            </span>
            <h1 className="mt-3 text-5xl font-bold leading-tight text-white">
              {study.name}
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-white/70">
              {study.tagline}
            </p>
          </div>

          {/* Key Result */}
          <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.03] p-8">
            <div className="flex items-start gap-4">
              <TrendingUp className="h-6 w-6 text-ember-light flex-shrink-0 mt-1" />
              <div>
                <p className="text-sm uppercase tracking-wide text-white/60">
                  Key Result
                </p>
                <p className="mt-1 text-3xl font-bold text-white">
                  {study.result}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Challenge & Solution */}
        <div className="section mt-16 grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-white">The Challenge</h2>
            <p className="mt-4 text-base leading-relaxed text-white/70">
              {study.challenge}
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Our Solution</h2>
            <ul className="mt-4 space-y-3">
              {study.solution.map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-cyan-glow flex-shrink-0 mt-0.5" />
                  <span className="text-base text-white/70">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Results */}
        <div className="section mt-16">
          <h2 className="text-2xl font-bold text-white">Results</h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {study.results.map((result, i) => (
              <div
                key={i}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-6"
              >
                <p className="text-base text-white/80">{result}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline & Services */}
        <div className="section mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
            <h3 className="text-lg font-semibold text-white">Timeline</h3>
            <p className="mt-2 text-base text-white/70">{study.timeline}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
            <h3 className="text-lg font-semibold text-white">Services Used</h3>
            <ul className="mt-3 space-y-2">
              {study.services.map((service, i) => (
                <li key={i} className="text-base text-white/70">
                  • {service}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="section mt-20 rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent p-12 text-center">
          <h2 className="text-3xl font-bold text-white">
            Ready to grow your business?
          </h2>
          <p className="mt-4 text-white/70">
            Let's build your success story. Get a free site audit today.
          </p>
          <a href="/#contact" className="btn-primary mt-8 inline-flex">
            Start Your Project
          </a>
        </div>

        {/* Next Study */}
        <div className="section mt-16">
          <p className="text-sm uppercase tracking-wide text-white/60">
            Next Case Study
          </p>
          <Link
            to={`/case-study/${nextStudy.slug}`}
            className="mt-6 block rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition-all hover:border-white/20 hover:bg-white/[0.05]"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-cyan-glow">
                  {nextStudy.category}
                </p>
                <h3 className="mt-2 text-2xl font-bold text-white">
                  {nextStudy.name}
                </h3>
                <p className="mt-1 text-white/60">{nextStudy.tagline}</p>
              </div>
              <ArrowLeft className="h-6 w-6 text-white/40 rotate-180 flex-shrink-0" />
            </div>
          </Link>
        </div>
      </main>
    </div>
  )
}

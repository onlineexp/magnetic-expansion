import { useState } from 'react'
import { Plus } from 'lucide-react'

const FAQS = [
  {
    question: 'How long does it take to build a new website?',
    answer:
      'Most custom websites launch in 3–5 weeks from kickoff, depending on scope and how quickly we get content and feedback from you. Rush timelines are available.',
  },
  {
    question: 'Do you only work with local businesses?',
    answer:
      "That's our focus — home services, healthcare practices, restaurants, retail, and other businesses that rely on customers nearby. Our design and SEO process is built specifically around local search.",
  },
  {
    question: "What's included in Local SEO Optimization?",
    answer:
      'Google Business Profile setup and optimization, local keyword targeting, on-page SEO, citation building, and monthly reporting so you can see rankings and traffic improve over time.',
  },
  {
    question: 'What does the maintenance plan cover?',
    answer:
      'Security updates, uptime monitoring, regular backups, and a set number of monthly content edits — plus priority support if something needs fixing fast.',
  },
  {
    question: 'Do I own my website after it launches?',
    answer:
      'Yes. You own your domain, content, and design outright. We simply recommend staying on a maintenance plan to keep everything running smoothly.',
  },
  {
    question: 'How much does it cost?',
    answer:
      'Pricing depends on the size and complexity of your project. Book a free site audit and we\'ll put together a straightforward quote with no hidden fees.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="section">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">FAQ</span>
          <h2 className="section-heading mt-6">
            Questions, <span className="gradient-text">answered</span>
          </h2>
          <p className="mt-5 text-white/60">
            Can't find what you're looking for? Reach out and we'll get back
            to you within one business day.
          </p>
        </div>

        <div className="mx-auto mt-14 max-w-3xl divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.02]">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div key={faq.question} className="px-6 sm:px-8">
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-medium text-white sm:text-lg">
                    {faq.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-white/15 transition-all duration-300 ${
                      isOpen ? 'rotate-45 border-cyan-glow text-cyan-glow' : 'text-white/60'
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <div
                  className="grid transition-[grid-template-rows] duration-300 ease-in-out"
                  style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 text-sm leading-relaxed text-white/60 sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

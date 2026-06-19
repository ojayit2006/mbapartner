import React from 'react'
import { FAQ } from '@/lib/data'
import { Accordion } from '@/components/ui/Accordion'

export function FAQSection({ faqs }: { faqs: FAQ[] }) {
  const globalFaqs = faqs

  return (
    <section className="bg-black py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">

          {/* Left header — 2/5 */}
          <div className="lg:col-span-2">
            <h2 className="font-black text-4xl sm:text-5xl uppercase text-white leading-tight mb-6">
              Got{' '}
              <span className="
                inline-block bg-neo-accent border-4 border-white text-black
                px-3 rotate-2 shadow-[4px_4px_0px_0px_#fff]
              ">
                Questions?
              </span>
            </h2>
            <p className="font-bold text-lg text-white/50 leading-relaxed mb-8">
              Everything you need to know before enrolling. Still unsure? Talk to a mentor directly.
            </p>
            <a
              href="/contact"
              className="
                inline-flex items-center gap-2
                border-4 border-white font-black text-sm text-white uppercase tracking-wide
                px-6 py-3
                hover:bg-white hover:text-black
                transition-all duration-100
                shadow-[4px_4px_0px_0px_#fff]
                hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px]
              "
            >
              Ask a Mentor →
            </a>
          </div>

          {/* Right accordion — 3/5 */}
          <div className="lg:col-span-3">
            <Accordion
              items={globalFaqs.map(f => ({ id: f.id, question: f.question, answer: f.answer }))}
              dark
            />
          </div>
        </div>
      </div>
    </section>
  )
}

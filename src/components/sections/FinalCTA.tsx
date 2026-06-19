import React from 'react'
import Link from 'next/link'
import { Star } from 'lucide-react'

export function FinalCTA() {
  return (
    <section className="relative bg-neo-accent border-t-4 border-black py-24 overflow-hidden">
      {/* Halftone overlay */}
      <div className="absolute inset-0 bg-halftone opacity-[0.04] pointer-events-none" />

      {/* Decorative stars */}
      <Star
        className="absolute top-8 right-16 text-black opacity-8 animate-spin-slow"
        style={{ width: 100, height: 100 }}
        strokeWidth={1.5}
        aria-hidden
      />
      <Star
        className="absolute bottom-8 right-48 text-black opacity-5 animate-spin-med"
        style={{ width: 60, height: 60 }}
        strokeWidth={1.5}
        aria-hidden
      />
      <Star
        className="absolute top-16 left-12 text-black opacity-5"
        style={{ width: 40, height: 40, animation: 'spin 15s linear infinite reverse' }}
        strokeWidth={1.5}
        aria-hidden
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

        {/* Pre-heading */}
        <div className="inline-block border-4 border-black bg-white px-5 py-2 font-black text-sm uppercase tracking-widest shadow-neo-sm rotate-1 mb-8">
          ★ Join 5,000+ Students Already Enrolled
        </div>

        {/* Headline */}
        <h2 className="font-black text-4xl sm:text-5xl lg:text-6xl uppercase text-black leading-tight mb-6">
          Ready to{' '}
          <span className="
            inline-block border-4 border-black bg-white
            px-4 -rotate-1 shadow-neo-md
          ">
            Accelerate
          </span>
          {' '}Your MBA Journey?
        </h2>

        <p className="font-bold text-xl text-black/70 mb-12 max-w-2xl mx-auto leading-relaxed">
          Placements · Live Projects · Case Competitions · Certifications.
          Everything your MBA career needs — in one place.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="
              inline-flex items-center justify-center gap-2
              bg-black border-4 border-black text-white font-black text-base uppercase tracking-wide
              px-10 py-5
              shadow-[6px_6px_0px_0px_#fff]
              hover:shadow-none hover:translate-x-[6px] hover:translate-y-[6px]
              transition-all duration-100
            "
          >
            Book Free Consultation
          </Link>
          <Link
            href="/#programs"
            className="
              inline-flex items-center justify-center gap-2
              bg-transparent border-4 border-black text-black font-black text-base uppercase tracking-wide
              px-10 py-5
              hover:bg-black hover:text-white
              transition-all duration-100
            "
          >
            Browse Programs →
          </Link>
        </div>
      </div>
    </section>
  )
}

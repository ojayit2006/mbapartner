import React from 'react'
import { Star } from 'lucide-react'
import { STATS, RECRUITERS } from '@/lib/data'

export function OutcomesBoard() {
  return (
    <section className="relative bg-neo-accent border-y-4 border-black py-20 overflow-hidden">
      {/* Decorative halftone overlay */}
      <div className="absolute inset-0 bg-halftone opacity-[0.04] pointer-events-none" />

      {/* Rotating stars (decorative) */}
      <Star
        className="absolute top-8 right-8 text-black opacity-10 animate-spin-slow"
        style={{ width: 120, height: 120 }}
        strokeWidth={1.5}
        aria-hidden
      />
      <Star
        className="absolute bottom-8 left-8 text-black opacity-10 animate-spin-med"
        style={{ width: 80, height: 80 }}
        strokeWidth={1.5}
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="mb-14">
          <h2 className="font-black text-4xl sm:text-5xl uppercase text-black leading-tight">
            Results That{' '}
            <span
              className="inline-block font-black"
              style={{ WebkitTextStroke: '3px #000', color: 'transparent' }}
            >
              Matter
            </span>
          </h2>
          <p className="font-bold text-lg text-black/60 mt-3">
            Numbers from our placement cell. Updated each semester.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {STATS.map(stat => (
            <div
              key={stat.label}
              className="
                border-4 border-black bg-white shadow-neo-md p-8 text-center
                hover:-translate-y-1 hover:shadow-neo-lg transition-all duration-200
              "
            >
              <div className="font-black text-5xl sm:text-6xl text-black leading-none mb-2">
                {stat.value}
              </div>
              <div className="font-bold text-xs text-black/50 uppercase tracking-widest">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Recruiter logos strip */}
        <div>
          <p className="font-black text-xs uppercase tracking-widest text-black/50 mb-5">
            Our students have been placed at:
          </p>
          <div className="flex flex-wrap gap-3">
            {RECRUITERS.map(name => (
              <span
                key={name}
                className="
                  border-4 border-black bg-white
                  px-5 py-2.5 font-black text-sm uppercase tracking-wide text-black
                  shadow-neo-sm
                  hover:-translate-y-0.5 hover:shadow-neo-md transition-all duration-100
                "
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

import React from 'react'
import { Testimonial } from '@/lib/data'
import { TestimonialCard } from '@/components/cards/TestimonialCard'

const rotations: ('left' | 'right' | 'none')[] = ['left', 'none', 'right', 'left', 'none', 'right']

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section id="testimonials" className="bg-neo-muted border-y-4 border-black py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="mb-12">
          <h2 className="font-black text-4xl sm:text-5xl uppercase leading-tight mb-4">
            Real{' '}
            <span
              className="inline-block font-black text-4xl sm:text-5xl"
              style={{ WebkitTextStroke: '3px #000', color: 'transparent' }}
            >
              Stories.
            </span>
            {' '}Real Outcomes.
          </h2>
          <p className="font-bold text-lg text-black/60">
            No stock photos. No fake reviews. Just MBA students who actually enrolled.
          </p>
        </div>

        {/* Desktop grid / mobile snap row */}
        <div className="
          hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8
        ">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} rotate={rotations[i % rotations.length]} />
          ))}
        </div>

        {/* Mobile snap scroll */}
        <div className="snap-row md:hidden pb-4">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} rotate={rotations[i % rotations.length]} />
          ))}
        </div>
      </div>
    </section>
  )
}

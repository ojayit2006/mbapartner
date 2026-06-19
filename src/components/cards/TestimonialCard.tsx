import React from 'react'
import { Linkedin } from 'lucide-react'
import { Testimonial } from '@/lib/data'

interface TestimonialCardProps {
  testimonial: Testimonial
  rotate?: 'left' | 'right' | 'none'
}

const rotateClasses = {
  left:  '-rotate-1',
  right: 'rotate-1',
  none:  '',
}

export function TestimonialCard({ testimonial, rotate = 'none' }: TestimonialCardProps) {
  const initials = testimonial.studentName.split(' ').map(n => n[0]).join('')

  return (
    <div className={`
      bg-white border-4 border-black shadow-neo-md p-8
      ${rotateClasses[rotate]}
      snap-item w-80 md:w-auto flex-shrink-0 flex flex-col
    `}>
      {/* Quote mark */}
      <div className="font-black text-6xl text-neo-accent leading-none mb-4 select-none">"</div>

      <blockquote className="font-bold italic leading-relaxed text-base flex-1 mb-6">
        {testimonial.quote}
      </blockquote>

      {/* Outcome pill */}
      <div className="
        bg-neo-secondary border-2 border-black px-3 py-1.5 mb-6
        font-black text-xs uppercase tracking-wide inline-block w-fit
      ">
        ✓ {testimonial.outcome}
      </div>

      {/* Student info */}
      <div className="flex items-center gap-4 border-t-4 border-black pt-5">
        <div className="
          w-14 h-14 border-4 border-black bg-neo-muted
          flex items-center justify-center font-black text-lg text-black flex-shrink-0
        ">
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-black text-base uppercase leading-tight">
            {testimonial.studentName}
          </p>
          <p className="font-bold text-xs text-black/60 mt-0.5">
            {testimonial.college}
          </p>
          <span className="
            inline-block bg-neo-bg border-2 border-black px-2 py-0.5 mt-1
            font-bold text-xs uppercase
          ">
            {testimonial.programEnrolled}
          </span>
        </div>
        <a
          href={testimonial.linkedin}
          aria-label="LinkedIn"
          className="
            border-4 border-black p-2 flex-shrink-0
            hover:bg-neo-accent transition-all duration-100
          "
        >
          <Linkedin className="h-4 w-4" strokeWidth={3} />
        </a>
      </div>
    </div>
  )
}

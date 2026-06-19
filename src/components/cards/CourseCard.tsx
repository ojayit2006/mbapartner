'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { Clock, FolderOpen, Users, ChevronDown, ShoppingCart, Check } from 'lucide-react'
import { Course, getSavePct } from '@/lib/data'
import { useCart } from '@/lib/cart'

interface CourseCardProps {
  course: Course
}

const categoryLabels: Record<string, string> = {
  career:      'Career',
  consulting:  'Consulting',
  competition: 'Competition',
  analytics:   'Analytics',
  bundle:      'Bundle',
}

const categoryColors: Record<string, string> = {
  career:      'bg-neo-accent',
  consulting:  'bg-[#0D9488] text-white',
  competition: 'bg-neo-muted',
  analytics:   'bg-[#16A34A] text-white',
  bundle:      'bg-black text-white',
}

const badgeLabels: Record<string, string> = {
  popular: '★ Popular',
  new:     '✦ New',
  limited: '⚡ Limited',
}

export function CourseCard({ course }: CourseCardProps) {
  const savePct = getSavePct(course.price, course.originalPrice)
  const catColor = categoryColors[course.category] || 'bg-neo-accent'
  const hasBadge = !!course.badge
  const { addItem, isInCart } = useCart()
  const [justAdded, setJustAdded] = useState(false)

  // One state entry per variant dropdown, initialised to empty string (placeholder)
  const [selections, setSelections] = useState<string[]>(
    (course.variants ?? []).map(() => '')
  )

  const setSelection = (i: number, value: string) =>
    setSelections(prev => prev.map((v, idx) => (idx === i ? value : v)))

  const inCart = isInCart(course.id)

  const handleAddToCart = () => {
    if (inCart) return
    const selectionMap: Record<string, string> = {}
    course.variants?.forEach((v, i) => { selectionMap[v.label] = selections[i] })
    addItem(course, selectionMap)
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 2000)
  }

  return (
    <article className="
      relative bg-white border-4 border-black
      shadow-neo-md hover:shadow-neo-lg
      hover:-translate-y-2 transition-all duration-200
      flex flex-col
    ">
      {/* Thumbnail */}
      <div className="border-b-4 border-black aspect-[2/1] bg-white overflow-hidden relative flex-shrink-0">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-full object-cover object-center"
        />

        {hasBadge && (
          <span className="
            absolute -top-3 -right-3 z-10
            bg-neo-accent border-4 border-black
            px-3 py-1 font-black text-xs uppercase tracking-widest
            shadow-neo-sm rotate-6
          ">
            {badgeLabels[course.badge!]}
          </span>
        )}
      </div>

      {/* Card body */}
      <div className="p-5 flex flex-col flex-1">
        {/* Category badge */}
        <span className={`
          self-start border-2 border-black
          px-3 py-1 mb-3 font-black text-xs uppercase tracking-widest
          ${catColor}
        `}>
          {categoryLabels[course.category]}
        </span>

        <h3 className="font-black text-xl uppercase leading-tight mb-2">
          {course.title}
        </h3>
        <p className="text-sm font-bold text-black/70 mb-4 leading-relaxed">
          {course.description}
        </p>

        {/* Variant dropdowns */}
        {course.variants && course.variants.length > 0 && (
          <div className="space-y-3 mb-4">
            {course.variants.map((variant, i) => (
              <div key={variant.label} className="relative">
                <label className="block font-black text-xs uppercase tracking-widest mb-1.5">
                  {variant.label}
                </label>
                <div className="relative">
                  <select
                    value={selections[i]}
                    onChange={e => setSelection(i, e.target.value)}
                    className="
                      w-full h-11 border-4 border-black bg-white
                      pl-4 pr-10 font-bold text-sm appearance-none cursor-pointer
                      focus:outline-none focus:bg-neo-secondary
                      transition-colors duration-100
                      shadow-neo-sm
                    "
                  >
                    <option value="" disabled>Select {variant.label}</option>
                    {variant.options.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                  <ChevronDown
                    className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none"
                    strokeWidth={3}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Meta row */}
        <div className="flex flex-wrap gap-3 text-xs font-bold uppercase tracking-wide border-y-4 border-black py-3 mb-4">
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" strokeWidth={3} />
            {course.duration}
          </span>
          <span className="flex items-center gap-1">
            <FolderOpen className="h-3.5 w-3.5" strokeWidth={3} />
            {course.projectCount} Project{course.projectCount !== 1 ? 's' : ''}
          </span>
          <span className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5" strokeWidth={3} />
            {course.mentorCount} Mentor{course.mentorCount !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Price row */}
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          {savePct > 0 && (
            <span className="line-through text-black/40 font-bold text-sm">
              ₹{course.originalPrice.toLocaleString('en-IN')}
            </span>
          )}
          <span className="font-black text-2xl">
            ₹{course.price.toLocaleString('en-IN')}
          </span>
          {savePct > 0 && (
            <span className="bg-neo-accent border-2 border-black px-2 py-0.5 text-xs font-black">
              SAVE {savePct}%
            </span>
          )}
        </div>

        {/* CTAs */}
        <div className="flex gap-3 mt-auto">
          <button
            onClick={handleAddToCart}
            className={[
              'flex-1 border-4 border-black font-black text-sm uppercase',
              'py-3 shadow-neo-sm flex items-center justify-center gap-2',
              'active:translate-x-[2px] active:translate-y-[2px] active:shadow-none',
              'transition-all duration-100',
              inCart || justAdded
                ? 'bg-black text-white cursor-default'
                : 'bg-neo-accent text-black hover:bg-neo-accent-dark',
            ].join(' ')}
          >
            {inCart || justAdded
              ? <><Check className="h-4 w-4" strokeWidth={3} /> Added</>
              : <><ShoppingCart className="h-4 w-4" strokeWidth={3} /> Add to Cart</>
            }
          </button>
          <Link
            href={`/courses/${course.slug}`}
            className="
              border-4 border-black font-black text-sm uppercase px-4 py-3
              hover:bg-black hover:text-white transition-all duration-100
              flex items-center
            "
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  )
}

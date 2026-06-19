import React from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { categories } from '@/lib/data'

export function CategoryBrowse() {
  return (
    <section className="bg-neo-bg py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="mb-12">
          <h2 className="font-black text-4xl sm:text-5xl uppercase leading-tight mb-4">
            Browse by{' '}
            <span className="
              inline-block bg-neo-secondary border-4 border-black
              px-3 rotate-1 shadow-neo-sm
            ">
              Career Goal
            </span>
          </h2>
          <p className="font-bold text-lg text-black/60">
            Pick the track that matches where you want to go.
          </p>
        </div>

        {/* 2×2 category grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {categories.map(cat => (
            <Link
              key={cat.id}
              href={`/category/${cat.id}`}
              className="
                relative block border-4 border-black bg-white shadow-neo-lg p-10
                hover:-translate-y-2 hover:shadow-neo-xl transition-all duration-200
                group overflow-hidden
              "
            >
              {/* Left color strip */}
              <div
                className="absolute left-0 top-0 h-full w-2"
                style={{ backgroundColor: cat.colorAccent }}
              />

              <div className="pl-6">
                {/* Icon + count row */}
                <div className="flex items-center justify-between mb-5">
                  <span className="
                    border-4 border-black bg-neo-bg p-3
                    font-black text-3xl
                    shadow-neo-sm
                  ">
                    {cat.icon}
                  </span>
                  <span className="
                    bg-neo-secondary border-2 border-black
                    px-3 py-1 font-black text-xs uppercase tracking-widest
                  ">
                    {cat.programCount} Program{cat.programCount !== 1 ? 's' : ''}
                  </span>
                </div>

                <h3 className="font-black text-3xl uppercase leading-tight mb-3">
                  {cat.label}
                </h3>
                <p className="font-bold text-sm text-black/60 leading-relaxed mb-6">
                  {cat.description}
                </p>

                <div className="
                  inline-flex items-center gap-2 border-4 border-black
                  px-5 py-3 font-black text-sm uppercase tracking-wide
                  bg-neo-bg shadow-neo-sm
                  group-hover:bg-black group-hover:text-white
                  transition-all duration-100
                ">
                  Explore Track
                  <ArrowRight className="h-4 w-4" strokeWidth={3} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

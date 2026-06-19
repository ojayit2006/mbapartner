'use client'
import React, { useState } from 'react'
import { Course, CourseCategory } from '@/lib/data'
import { CourseCard } from '@/components/cards/CourseCard'

type FilterTab = 'all' | CourseCategory

const tabs: { id: FilterTab; label: string }[] = [
  { id: 'all',         label: 'All' },
  { id: 'bundle',      label: 'Combos' },
  { id: 'career',      label: 'Placement' },
  { id: 'consulting',  label: 'Live Projects' },
  { id: 'competition', label: 'Case Comps' },
  { id: 'analytics',   label: 'Certifications' },
]

// Section headers shown when "All" is active — mirrors the original site grouping
const sectionGroups: { category: CourseCategory; header: string; sub?: string }[] = [
  { category: 'bundle',      header: 'All-In-One Combos' },
  { category: 'career',      header: 'Placements Bootcamp & Combos' },
  { category: 'consulting',  header: 'Live Projects', sub: 'Prodmark Consultants Pvt. Ltd.' },
  { category: 'competition', header: 'Case Competition & Combos' },
  { category: 'analytics',   header: 'Certification Courses' },
]

function SectionHeader({ header, sub }: { header: string; sub?: string }) {
  return (
    <div className="col-span-full flex items-center gap-4 mt-10 first:mt-0">
      {/* Coloured left rule */}
      <div className="w-1.5 self-stretch bg-neo-accent flex-shrink-0" />
      <div>
        <h3 className="font-black text-2xl sm:text-3xl uppercase leading-tight text-black">
          {header}
        </h3>
        {sub && (
          <p className="font-bold text-sm text-black/50 uppercase tracking-wide mt-0.5">
            {sub}
          </p>
        )}
      </div>
      {/* Horizontal rule */}
      <div className="flex-1 border-t-4 border-black" />
    </div>
  )
}

export function FeaturedPrograms({ courses }: { courses: Course[] }) {
  const [activeTab, setActiveTab] = useState<FilterTab>('all')

  return (
    <section id="programs" className="bg-neo-bg py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="mb-12">
          <h2 className="font-black text-4xl sm:text-5xl uppercase leading-tight mb-4">
            Programs Built For{' '}
            <span className="
              inline-block bg-neo-accent border-4 border-black
              px-3 rotate-1 shadow-neo-sm
            ">
              Real MBA Outcomes
            </span>
          </h2>
          <p className="font-bold text-lg text-black/60">
            Choose by goal, not by guess.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-3 mb-10">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={[
                'px-5 py-2.5 border-4 border-black font-black text-sm uppercase tracking-wide',
                'transition-all duration-100',
                activeTab === tab.id
                  ? 'bg-black text-white shadow-none translate-x-[2px] translate-y-[2px]'
                  : 'bg-white text-black shadow-neo-sm hover:bg-neo-secondary active:shadow-none active:translate-x-[2px] active:translate-y-[2px]',
              ].join(' ')}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grouped view — shown when "All" is selected */}
        {activeTab === 'all' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
            {sectionGroups.map(group => {
              const groupCourses = courses.filter(c => c.category === group.category)
              if (groupCourses.length === 0) return null
              return (
                <React.Fragment key={group.category}>
                  <SectionHeader header={group.header} sub={group.sub} />
                  {groupCourses.map(course => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </React.Fragment>
              )
            })}
          </div>
        )}

        {/* Filtered view — shown when a specific tab is active */}
        {activeTab !== 'all' && (() => {
          const filtered = courses.filter(c => c.category === activeTab)
          const group = sectionGroups.find(g => g.category === activeTab)
          return (
            <>
              {group && (
                <div className="mb-8">
                  <SectionHeader header={group.header} sub={group.sub} />
                </div>
              )}
              {filtered.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
                  {filtered.map(course => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </div>
              ) : (
                <div className="border-4 border-black bg-white p-16 text-center shadow-neo-md">
                  <p className="font-black text-2xl uppercase">No programs found</p>
                  <p className="font-bold text-black/60 mt-2">Try a different filter above.</p>
                </div>
              )}
            </>
          )
        })()}
      </div>
    </section>
  )
}


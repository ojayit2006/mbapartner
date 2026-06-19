'use client'
import React, { useState } from 'react'
import type { GetStaticPaths, GetStaticProps, NextPage } from 'next'
import Head from 'next/head'
import Link from 'next/link'
import { ChevronRight, Clock, FolderOpen, Users, CheckCircle2, Star } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { MentorCard } from '@/components/cards/MentorCard'
import { TestimonialCard } from '@/components/cards/TestimonialCard'
import { Accordion } from '@/components/ui/Accordion'
import { testimonials, faqs, getSavePct, Course, Mentor } from '@/lib/data'
import { getAllCourses, getCourseBySlug, getMentorsByIds } from '@/lib/db'

interface Props {
  course: Course
  mentors: Mentor[]
}

const CoursePage: NextPage<Props> = ({ course, mentors }) => {
  const [enrolled, setEnrolled] = useState(false)
  const savePct = getSavePct(course.price, course.originalPrice)
  const courseFaqs = faqs.filter(f => f.scope === 'global' || f.scope === 'course')
  const courseTestimonials = testimonials.filter(t =>
    t.programEnrolled === course.shortTitle || testimonials.indexOf(t) < 3
  )

  const whatsIncluded = [
    { label: 'Live Sessions', value: `${course.sessionCount} sessions` },
    { label: 'Duration',      value: course.duration },
    { label: 'Projects',      value: `${course.projectCount} real project${course.projectCount !== 1 ? 's' : ''}` },
    { label: 'Mentors',       value: `${course.mentorCount} IIM alumni` },
    { label: 'Certificate',   value: 'On completion' },
    { label: 'Community',     value: 'WhatsApp + Telegram' },
  ]

  return (
    <>
      <Head>
        <title>{course.title} — MBA Partner</title>
        <meta name="description" content={course.description} />
      </Head>

      <Navbar />

      {/* Sticky bottom CTA (mobile only) */}
      <div className="
        fixed bottom-0 left-0 right-0 z-40 md:hidden
        border-t-4 border-black bg-neo-accent
        flex items-center justify-between px-4 py-3
        shadow-[0_-4px_0px_0px_#000]
      ">
        <div>
          {savePct > 0 && (
            <span className="line-through text-black/50 font-bold text-xs mr-2">
              ₹{course.originalPrice.toLocaleString('en-IN')}
            </span>
          )}
          <span className="font-black text-xl">₹{course.price.toLocaleString('en-IN')}</span>
        </div>
        <button
          onClick={() => setEnrolled(true)}
          className="
            bg-black border-4 border-black text-white font-black text-sm uppercase
            px-6 py-3
            shadow-[3px_3px_0px_0px_#fff]
            active:shadow-none active:translate-x-[3px] active:translate-y-[3px]
            transition-all duration-100
          "
        >
          Enroll Now →
        </button>
      </div>

      <main className="pb-24 md:pb-0">

        {/* Breadcrumb */}
        <div className="bg-neo-bg border-b-4 border-black py-3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-2 font-bold text-sm uppercase tracking-wide text-black/50">
              <Link href="/" className="hover:text-black transition-colors">Home</Link>
              <ChevronRight className="h-4 w-4" strokeWidth={3} />
              <Link href="/#programs" className="hover:text-black transition-colors">Programs</Link>
              <ChevronRight className="h-4 w-4" strokeWidth={3} />
              <span className="text-black">{course.shortTitle}</span>
            </nav>
          </div>
        </div>

        {/* Hero + Enrollment card */}
        <section className="bg-neo-bg border-b-4 border-black py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

              {/* Left — course info */}
              <div className="lg:col-span-3">
                <span className="
                  inline-block bg-neo-accent border-4 border-black
                  px-4 py-1.5 font-black text-xs uppercase tracking-widest mb-4
                  shadow-neo-sm rotate-1
                ">
                  {course.category.charAt(0).toUpperCase() + course.category.slice(1)} Track
                </span>

                <h1 className="font-black text-4xl sm:text-5xl uppercase leading-tight mb-4">
                  {course.title}
                </h1>
                <p className="font-bold text-lg text-black/60 leading-relaxed mb-8 max-w-2xl">
                  {course.longDescription}
                </p>

                {/* Quick meta */}
                <div className="flex flex-wrap gap-4 mb-8">
                  {[
                    { icon: Clock, text: course.duration },
                    { icon: FolderOpen, text: `${course.projectCount} Projects` },
                    { icon: Users, text: `${course.mentorCount} Mentors` },
                    { icon: Star, text: `${course.sessionCount} Live Sessions` },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} className="
                      flex items-center gap-2 border-4 border-black bg-white
                      px-4 py-2 font-black text-sm uppercase
                      shadow-neo-sm
                    ">
                      <Icon className="h-4 w-4" strokeWidth={3} />
                      {text}
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {course.tags.map(tag => (
                    <span key={tag} className="
                      border-2 border-black bg-neo-secondary
                      px-3 py-1 font-black text-xs uppercase tracking-wide
                    ">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right — enrollment card (sticky desktop) */}
              <div className="lg:col-span-2">
                <div className="
                  border-4 border-black bg-white shadow-neo-xl p-8
                  sticky top-24
                ">
                  {/* Price */}
                  <div className="flex items-center gap-4 mb-6 pb-6 border-b-4 border-black">
                    {savePct > 0 && (
                      <span className="line-through text-black/40 font-bold text-lg">
                        ₹{course.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                    <span className="font-black text-4xl">₹{course.price.toLocaleString('en-IN')}</span>
                    {savePct > 0 && (
                      <span className="bg-neo-accent border-2 border-black px-2 py-0.5 font-black text-xs">
                        SAVE {savePct}%
                      </span>
                    )}
                  </div>

                  {/* What's included */}
                  <div className="space-y-3 mb-6">
                    {whatsIncluded.map(item => (
                      <div key={item.label} className="flex justify-between font-bold text-sm">
                        <span className="text-black/60 uppercase tracking-wide">{item.label}</span>
                        <span className="font-black">{item.value}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <button
                    onClick={() => setEnrolled(true)}
                    className="
                      w-full bg-neo-accent border-4 border-black font-black text-base uppercase
                      py-4 mb-4 shadow-neo-md
                      active:shadow-none active:translate-x-[4px] active:translate-y-[4px]
                      transition-all duration-100
                    "
                  >
                    Enroll Now →
                  </button>
                  {/* Guarantee */}
                  <div className="border-4 border-black bg-neo-muted p-4">
                    <p className="font-black text-sm uppercase tracking-wide mb-1">
                      30-Day Outcome Guarantee
                    </p>
                    <p className="font-bold text-xs text-black/70 leading-relaxed">
                      Not satisfied in the first 7 days? Get a full refund — no questions asked.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What's Included */}
        <section className="bg-black bg-grid-white py-16 border-b-4 border-black">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-black text-3xl sm:text-4xl uppercase text-white mb-10">
              What's{' '}
              <span className="bg-neo-accent text-black px-2">Included</span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {whatsIncluded.map(item => (
                <div key={item.label} className="border-4 border-white bg-neo-bg p-6 shadow-neo-wht">
                  <div className="font-black text-2xl mb-1">{item.value}</div>
                  <div className="font-bold text-xs text-black/60 uppercase tracking-wide">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Who This Is For */}
        <section className="bg-neo-bg border-b-4 border-black py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-black text-3xl sm:text-4xl uppercase mb-10">
              Who This Is{' '}
              <span className="inline-block bg-neo-secondary border-4 border-black px-3 shadow-neo-sm">
                For
              </span>
            </h2>
            <div className="flex flex-wrap gap-4">
              {course.targetAudience.map(profile => (
                <span key={profile} className="
                  border-4 border-black bg-white shadow-neo-sm
                  px-5 py-3 font-black text-sm uppercase tracking-wide
                ">
                  {profile}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Curriculum */}
        <section className="bg-neo-bg border-b-4 border-black py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-black text-3xl sm:text-4xl uppercase mb-10">
              Curriculum
            </h2>
            <Accordion
              items={course.curriculum.map((m, i) => ({
                id: `m${i}`,
                question: m.module,
                answer: m.lessons.join(' · '),
              }))}
            />
          </div>
        </section>

        {/* Mentor Profiles */}
        {mentors.length > 0 && (
          <section className="bg-black bg-grid-white border-b-4 border-black py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="font-black text-3xl sm:text-4xl uppercase text-white mb-10">
                Your{' '}
                <span className="bg-neo-accent text-black px-2">Mentors</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {mentors.map(mentor => (
                  <MentorCard key={mentor.id} mentor={mentor} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Expected Outcomes */}
        <section className="bg-neo-accent border-y-4 border-black py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-black text-3xl sm:text-4xl uppercase text-black mb-10">
              After This Program, You Will:
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {course.outcomes.map((outcome, i) => (
                <div key={i} className="
                  border-4 border-black bg-white shadow-neo-md
                  flex items-start gap-4 p-6
                ">
                  <CheckCircle2 className="h-6 w-6 flex-shrink-0 text-black mt-0.5" strokeWidth={3} />
                  <span className="font-black text-base leading-tight">{outcome}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-neo-muted border-b-4 border-black py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-black text-3xl sm:text-4xl uppercase mb-10">
              Student Stories
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {courseTestimonials.slice(0, 3).map(t => (
                <TestimonialCard key={t.id} testimonial={t} />
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-black py-16 border-b-4 border-black">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-black text-3xl sm:text-4xl uppercase text-white mb-10">
              FAQs
            </h2>
            <Accordion
              items={courseFaqs.map(f => ({ id: f.id, question: f.question, answer: f.answer }))}
              dark
            />
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-neo-secondary border-t-4 border-black py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-black text-3xl sm:text-4xl uppercase mb-4">
              Ready to Enroll?
            </h2>
            <p className="font-bold text-lg text-black/60 mb-8">
              Next cohort starts soon. Seats are limited.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setEnrolled(true)}
                className="
                  bg-black border-4 border-black text-white font-black text-base uppercase
                  px-10 py-5
                  shadow-neo-md
                  active:shadow-none active:translate-x-[4px] active:translate-y-[4px]
                  transition-all duration-100
                "
              >
                Enroll — ₹{course.price.toLocaleString('en-IN')} →
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  const all = await getAllCourses()
  return { paths: all.map(c => ({ params: { slug: c.slug } })), fallback: 'blocking' }
}

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const course = await getCourseBySlug(params?.slug as string)
  if (!course) return { notFound: true }
  const mentors = await getMentorsByIds(course.mentorIds)
  return { props: { course, mentors }, revalidate: 60 }
}

export default CoursePage

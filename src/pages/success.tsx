import React from 'react'
import type { NextPage } from 'next'
import Head from 'next/head'
import Link from 'next/link'
import { Mail, MessageCircle, Monitor, ArrowRight } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

const nextSteps = [
  {
    step: '01',
    icon: Mail,
    title: 'Check Your Email',
    body: 'Your enrollment confirmation and portal access link are on their way to your inbox within 10 minutes.',
  },
  {
    step: '02',
    icon: MessageCircle,
    title: 'Join the WhatsApp Group',
    body: 'Click the link in your email to join your cohort WhatsApp group. This is where batch mates and mentors connect.',
  },
  {
    step: '03',
    icon: Monitor,
    title: 'Access Your Portal',
    body: 'Log into the student portal to see your schedule, resources, and upcoming live session links.',
  },
]

const SuccessPage: NextPage = () => {
  return (
    <>
      <Head>
        <title>You're Enrolled! — MBA Partner</title>
      </Head>

      <Navbar />

      <main className="bg-neo-accent min-h-screen py-20">
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Halftone overlay */}
          <div className="absolute inset-0 bg-halftone opacity-[0.04] pointer-events-none rounded-none" />

          {/* Check icon */}
          <div className="relative text-center mb-10">
            <div className="
              inline-flex items-center justify-center
              w-28 h-28 border-8 border-black bg-white
              shadow-neo-xl mb-6
            ">
              <svg viewBox="0 0 24 24" fill="none" className="w-14 h-14">
                <path
                  d="M5 13l4 4L19 7"
                  stroke="#000"
                  strokeWidth="4"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                />
              </svg>
            </div>

            <h1 className="font-black text-5xl sm:text-6xl uppercase text-black mb-4 leading-tight">
              You're In!
            </h1>
            <p className="font-bold text-xl text-black/70 max-w-lg mx-auto leading-relaxed">
              Welcome to MBA Partner. Your journey to a standout MBA career starts now.
            </p>
          </div>

          {/* Next steps card */}
          <div className="border-4 border-black bg-white shadow-neo-xl mb-8">
            <div className="border-b-4 border-black bg-black px-8 py-5">
              <h2 className="font-black text-xl uppercase text-white">Next Steps</h2>
            </div>
            <div className="divide-y-4 divide-black">
              {nextSteps.map(({ step, icon: Icon, title, body }) => (
                <div key={step} className="flex gap-6 p-8">
                  <div className="
                    flex-shrink-0 w-14 h-14 border-4 border-black bg-neo-accent
                    flex items-center justify-center font-black text-xl
                    shadow-neo-sm
                  ">
                    {step}
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <Icon className="h-5 w-5" strokeWidth={3} />
                      <h3 className="font-black text-lg uppercase">{title}</h3>
                    </div>
                    <p className="font-bold text-sm text-black/60 leading-relaxed">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Referral CTA */}
          <div className="border-4 border-black bg-neo-secondary shadow-neo-md p-8 mb-8">
            <div className="flex items-start gap-5">
              <div className="font-black text-4xl flex-shrink-0">💰</div>
              <div>
                <h3 className="font-black text-lg uppercase mb-2">
                  Refer a Friend → Earn ₹500
                </h3>
                <p className="font-bold text-sm text-black/70 leading-relaxed mb-5">
                  Know someone who would benefit from MBA Partner? Refer them and earn ₹500 credit when they enroll.
                </p>
                <button className="
                  border-4 border-black bg-black text-white font-black text-sm uppercase
                  px-6 py-3 shadow-[4px_4px_0px_0px_#fff]
                  active:shadow-none active:translate-x-[4px] active:translate-y-[4px]
                  transition-all duration-100
                ">
                  Get Your Referral Link →
                </button>
              </div>
            </div>
          </div>

          {/* Back to programs */}
          <div className="text-center">
            <Link
              href="/"
              className="
                inline-flex items-center gap-2
                border-4 border-black bg-white font-black text-sm uppercase
                px-8 py-4 shadow-neo-md
                hover:bg-black hover:text-white transition-all duration-100
              "
            >
              <ArrowRight className="h-4 w-4 rotate-180" strokeWidth={3} />
              Back to Home
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}

export default SuccessPage

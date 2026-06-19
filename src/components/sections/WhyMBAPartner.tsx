import React from 'react'
import { Users, Briefcase, Target, Trophy, MessageSquare, BarChart3 } from 'lucide-react'

const features = [
  {
    icon: Users,
    title: 'IIM Alumni Mentors',
    body: 'Learn directly from mentors placed at McKinsey, BCG, HUL, and JP Morgan — people who\'ve cracked exactly what you\'re trying to crack.',
  },
  {
    icon: Briefcase,
    title: 'Real Live Projects',
    body: 'Work on actual client projects through Prodmark Consultants. Your portfolio won\'t have dummy work — it\'ll have real deliverables.',
  },
  {
    icon: Target,
    title: '360° Placement Prep',
    body: 'CV, Mock PI, GD, domain knowledge, and recruiter connects — every dimension of placement prep under one roof.',
  },
  {
    icon: Trophy,
    title: 'Case Competition Training',
    body: 'AIR 1 mentorship methodology. 30+ winning PPT frameworks. Live competition simulations. We\'ve built the playbook.',
  },
  {
    icon: MessageSquare,
    title: 'Peer Community',
    body: 'Join 10,000+ MBA students in our WhatsApp and Telegram network. Peer prep, job alerts, case partners — all in one place.',
  },
  {
    icon: BarChart3,
    title: 'Outcome Tracking',
    body: 'We measure success by your placement, not our enrollment numbers. Our placement cell tracks and celebrates every win.',
  },
]

export function WhyMBAPartner() {
  return (
    <section className="bg-black bg-grid-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="mb-14">
          <h2 className="font-black text-4xl sm:text-5xl uppercase leading-tight text-white mb-4">
            Why Serious MBA{' '}
            <span className="
              inline-block bg-neo-accent border-4 border-white
              px-3 -rotate-1 shadow-[4px_4px_0px_0px_#fff] text-black
            ">
              Candidates
            </span>
            {' '}Choose Us
          </h2>
          <p className="font-bold text-lg text-white/50 max-w-2xl">
            Not a coaching shop. Not a content library. A deliberate career acceleration system built by people who\'ve been on both sides of the table.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="
                bg-neo-bg border-4 border-black shadow-neo-md p-8
                hover:-translate-y-1 hover:shadow-neo-lg transition-all duration-200
              "
            >
              <div className="
                border-4 border-black bg-neo-accent p-4 mb-6 w-fit
                shadow-neo-sm
              ">
                <Icon className="h-8 w-8 text-black" strokeWidth={3} />
              </div>
              <h3 className="font-black text-lg uppercase leading-tight mb-3">
                {title}
              </h3>
              <p className="font-bold text-sm leading-relaxed text-black/70">
                {body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

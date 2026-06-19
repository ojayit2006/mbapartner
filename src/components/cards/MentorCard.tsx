import React from 'react'
import { Linkedin } from 'lucide-react'
import { Mentor } from '@/lib/data'

interface MentorCardProps {
  mentor: Mentor
}

const almaMaterInitials: Record<string, string> = {}

export function MentorCard({ mentor }: MentorCardProps) {
  const initials = mentor.name.split(' ').map(n => n[0]).join('')

  return (
    <div className="
      border-4 border-black bg-white shadow-neo-md p-6
      hover:-translate-y-1 hover:shadow-neo-lg transition-all duration-200
    ">
      {/* Photo / initials */}
      <div className="
        w-20 h-20 border-4 border-black bg-neo-muted mb-4
        flex items-center justify-center font-black text-2xl text-black
        flex-shrink-0
      ">
        {initials}
      </div>

      <h4 className="font-black text-lg uppercase leading-tight mb-1">
        {mentor.name}
      </h4>

      <div className="flex flex-wrap gap-2 mb-3">
        <span className="bg-neo-accent border-2 border-black px-2 py-0.5 font-black text-xs uppercase">
          {mentor.almaMater}
        </span>
        <span className="bg-neo-bg border-2 border-black px-2 py-0.5 font-bold text-xs">
          {mentor.company}
        </span>
      </div>

      <p className="font-bold text-sm leading-relaxed text-black/70 mb-4">
        {mentor.bio}
      </p>

      <a
        href={mentor.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="
          inline-flex items-center gap-2 border-4 border-black px-4 py-2
          font-black text-sm uppercase tracking-wide
          hover:bg-black hover:text-white transition-all duration-100
        "
      >
        <Linkedin className="h-4 w-4" strokeWidth={3} />
        LinkedIn
      </a>
    </div>
  )
}

import React from 'react'
import Link from 'next/link'
import { Linkedin, Instagram, MessageCircle, Send } from 'lucide-react'

const programs = [
  { label: 'Placements Bootcamp',    href: '/courses/placements-bootcamp' },
  { label: 'Live Projects',          href: '/courses/live-project-1-domain' },
  { label: 'Case Competitions',      href: '/courses/case-competition-bootcamp' },
  { label: 'Advanced Excel',         href: '/courses/advanced-excel-certification' },
  { label: 'Power BI',               href: '/courses/power-bi-certification' },
  { label: 'All-In-One Combo',       href: '/courses/all-in-one-combo' },
]

const company = [
  { label: 'Success Stories', href: '/success-stories' },
  { label: 'Mentors',         href: '/mentors' },
]

const legal = [
  { label: 'Privacy Policy',   href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Refund Policy',    href: '/refund' },
]

const socials = [
  { icon: Linkedin,       label: 'LinkedIn',  href: '#' },
  { icon: Instagram,      label: 'Instagram', href: '#' },
  { icon: MessageCircle,  label: 'WhatsApp',  href: '#' },
  { icon: Send,           label: 'Telegram',  href: '#' },
]

export function Footer() {
  return (
    <footer className="bg-black border-t-4 border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand column */}
          <div>
            <div className="
              inline-block bg-neo-accent border-4 border-white
              px-4 py-2 font-black text-black text-xl uppercase tracking-tight
              shadow-[4px_4px_0px_0px_#fff] mb-6
            ">
              MBA Partner
            </div>
            <p className="font-bold text-sm text-white/70 leading-relaxed mb-6">
              Initiative by Alumni of Old IIM.<br />
              Built for serious MBA candidates who want to accelerate their careers — not just prepare for them.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="
                    border-4 border-white p-2.5 text-white
                    hover:bg-neo-accent hover:border-neo-accent hover:text-black
                    transition-all duration-100
                  "
                >
                  <Icon className="h-4 w-4" strokeWidth={3} />
                </a>
              ))}
            </div>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-black text-sm uppercase tracking-widest text-neo-accent border-b-4 border-neo-accent pb-3 mb-6">
              Programs
            </h4>
            <ul className="space-y-3">
              {programs.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-bold text-sm text-white/70 hover:text-neo-accent transition-colors duration-100"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-black text-sm uppercase tracking-widest text-neo-accent border-b-4 border-neo-accent pb-3 mb-6">
              Company
            </h4>
            <ul className="space-y-3">
              {company.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-bold text-sm text-white/70 hover:text-neo-accent transition-colors duration-100"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal + CTA */}
          <div>
            <h4 className="font-black text-sm uppercase tracking-widest text-neo-accent border-b-4 border-neo-accent pb-3 mb-6">
              Legal
            </h4>
            <ul className="space-y-3 mb-8">
              {legal.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-bold text-sm text-white/70 hover:text-neo-accent transition-colors duration-100"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <a
              href="https://wa.me/919999999999?text=Hi%2C%20I%27d%20like%20to%20book%20a%20free%20consultation"
              target="_blank"
              rel="noopener noreferrer"
              className="
                block w-full px-6 py-4 text-center
                font-black text-sm uppercase tracking-wide text-black
                bg-neo-accent border-4 border-white
                shadow-[4px_4px_0px_0px_#fff]
                hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px]
                transition-all duration-100
              "
            >
              Book Free Consultation
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t-4 border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-bold text-sm text-white/50">
            © 2025 MBA Partner · Initiative by Alumni of Old IIM
          </p>
          <p className="font-bold text-sm text-white/50">
            Made with ♦ in India
          </p>
        </div>
      </div>
    </footer>
  )
}

'use client'
import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface AccordionItem {
  id: string
  question: string
  answer: string
}

interface AccordionProps {
  items: AccordionItem[]
  dark?: boolean
}

export function Accordion({ items, dark = false }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null)

  const toggle = (id: string) => setOpenId(prev => (prev === id ? null : id))

  return (
    <div className="space-y-4">
      {items.map(item => {
        const isOpen = openId === item.id
        return (
          <div
            key={item.id}
            className={[
              'border-4',
              dark ? 'border-white' : 'border-black',
            ].join(' ')}
          >
            <button
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              className={[
                'w-full flex items-center justify-between gap-4 px-8 py-5 text-left',
                'font-black text-lg uppercase tracking-tight',
                'transition-all duration-100 focus-visible:outline-none',
                isOpen
                  ? dark ? 'bg-neo-accent text-black' : 'bg-neo-secondary text-black'
                  : dark ? 'bg-neo-bg text-black hover:bg-neo-secondary' : 'bg-neo-bg text-black hover:bg-neo-secondary',
              ].join(' ')}
            >
              <span>{item.question}</span>
              <ChevronDown
                className={[
                  'flex-shrink-0 h-5 w-5 transition-transform duration-200',
                  isOpen ? 'rotate-180' : '',
                ].join(' ')}
                strokeWidth={3}
              />
            </button>

            {isOpen && (
              <div
                className={[
                  'px-8 py-6 font-bold leading-relaxed text-base',
                  dark ? 'bg-white text-black border-t-4 border-white' : 'bg-white text-black border-t-4 border-black',
                ].join(' ')}
              >
                {item.answer}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

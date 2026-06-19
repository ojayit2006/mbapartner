import React from 'react'

const items = [
  '★ IIM Alumni',
  '★ ISB Alumni',
  '★ MDI Gurgaon',
  '★ XLRI Jamshedpur',
  '★ SIBM Pune',
  '★ SPJIMR Mumbai',
  '★ IIM Kozhikode',
  '★ IMT Ghaziabad',
  '★ IIM Indore',
  '★ Great Lakes',
]

export function MarqueeBanner() {
  const track = [...items, ...items]

  return (
    <div className="bg-neo-secondary border-y-4 border-black overflow-hidden py-4">
      <div className="marquee-track">
        {track.map((item, i) => (
          <span
            key={i}
            className="px-8 font-black text-lg uppercase tracking-widest text-black whitespace-nowrap"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

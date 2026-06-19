'use client'
import React from 'react'
import Link from 'next/link'
import { ShoppingCart } from 'lucide-react'
import { useCart } from '@/lib/cart'

export function Navbar() {
  const { itemCount } = useCart()

  return (
    <header className="sticky top-0 z-50 bg-black border-b-4 border-black">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex-shrink-0">
          <span className="
            inline-block bg-neo-accent border-4 border-neo-accent
            px-4 py-1.5 font-black text-black text-base uppercase tracking-tight
            shadow-[3px_3px_0px_0px_#fff]
            hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px]
            transition-all duration-100
          ">
            MBA Partner
          </span>
        </Link>

        {/* Tagline */}
        <p className="hidden md:block font-black text-xs uppercase tracking-widest text-white/50">
          Placement Bootcamps · Live Projects · Certifications
        </p>

        {/* Cart */}
        <Link
          href="/cart"
          className="relative border-4 border-white p-2.5 text-white hover:bg-white hover:text-black transition-all duration-100"
          aria-label="Cart"
        >
          <ShoppingCart className="h-5 w-5" strokeWidth={3} />
          {itemCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-neo-accent border-2 border-black text-black font-black text-xs w-5 h-5 flex items-center justify-center">
              {itemCount}
            </span>
          )}
        </Link>
      </nav>
    </header>
  )
}

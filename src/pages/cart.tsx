'use client'
import React, { useState } from 'react'
import type { NextPage } from 'next'
import Head from 'next/head'
import Link from 'next/link'
import { X, Tag, ShieldCheck, Lock } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { useCart } from '@/lib/cart'

const CartPage: NextPage = () => {
  const { items, removeItem } = useCart()
  const [promoCode, setPromoCode] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)

  const subtotal = items.reduce((sum, i) => sum + i.course.price, 0)
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0
  const total = subtotal - discount

  return (
    <>
      <Head>
        <title>Cart — MBA Partner</title>
      </Head>

      <Navbar />

      <main className="bg-neo-bg min-h-screen py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <h1 className="font-black text-4xl sm:text-5xl uppercase mb-10">
            Your Cart
          </h1>

          {items.length === 0 ? (
            <div className="border-4 border-black bg-white shadow-neo-md p-16 text-center">
              <p className="font-black text-2xl uppercase mb-4">Your cart is empty</p>
              <Link
                href="/#programs"
                className="
                  inline-block bg-neo-accent border-4 border-black font-black text-sm uppercase
                  px-8 py-4 shadow-neo-md
                  hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px]
                  transition-all duration-100
                "
              >
                Browse Programs →
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

              {/* Cart items */}
              <div className="lg:col-span-2 space-y-6">
                {items.map(({ course, selections }) => (
                  <div
                    key={course.id}
                    className="border-4 border-black bg-white shadow-neo-md flex gap-5 p-5"
                  >
                    {/* Thumbnail */}
                    <div className="w-24 h-24 flex-shrink-0 border-4 border-black bg-white overflow-hidden">
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-black text-lg uppercase leading-tight mb-1">
                        {course.title}
                      </h3>
                      <p className="font-bold text-sm text-black/60 mb-1">
                        {course.duration} · {course.sessionCount} sessions
                      </p>
                      {Object.entries(selections).filter(([, v]) => v).map(([label, value]) => (
                        <p key={label} className="font-bold text-xs text-black/50 uppercase">
                          {label}: {value}
                        </p>
                      ))}
                      <div className="flex items-center gap-3 mt-2">
                        <span className="font-black text-xl">₹{course.price.toLocaleString('en-IN')}</span>
                        {course.originalPrice > course.price && (
                          <span className="line-through text-black/40 font-bold text-sm">
                            ₹{course.originalPrice.toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => removeItem(course.id)}
                      aria-label="Remove item"
                      className="
                        self-start border-4 border-black p-2
                        hover:bg-black hover:text-white transition-all duration-100
                        flex-shrink-0
                      "
                    >
                      <X className="h-4 w-4" strokeWidth={3} />
                    </button>
                  </div>
                ))}

                <Link
                  href="/#programs"
                  className="
                    inline-flex items-center gap-2 border-4 border-black font-black text-sm uppercase
                    px-6 py-3
                    hover:bg-black hover:text-white transition-all duration-100
                  "
                >
                  ← Continue Shopping
                </Link>
              </div>

              {/* Order summary */}
              <div className="lg:col-span-1">
                <div className="border-4 border-black bg-neo-secondary shadow-neo-lg p-8 sticky top-24">
                  <h2 className="font-black text-xl uppercase mb-6 pb-4 border-b-4 border-black">
                    Order Summary
                  </h2>

                  {/* Promo code */}
                  <div className="mb-6">
                    <label className="block font-black text-sm uppercase tracking-wide mb-2">
                      Promo Code
                    </label>
                    <div className="flex gap-0">
                      <div className="relative flex-1">
                        <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" strokeWidth={3} />
                        <input
                          type="text"
                          value={promoCode}
                          onChange={e => setPromoCode(e.target.value)}
                          placeholder="Enter code"
                          className="
                            w-full h-14 border-4 border-r-0 border-black bg-white
                            pl-10 pr-4 font-bold text-sm uppercase placeholder:text-black/30
                            focus:outline-none focus:bg-white
                          "
                        />
                      </div>
                      <button
                        onClick={() => { if (promoCode) setPromoApplied(true) }}
                        className="
                          border-4 border-black bg-black text-white font-black text-sm uppercase
                          px-5 h-14 flex-shrink-0
                          hover:bg-zinc-900 transition-all duration-100
                        "
                      >
                        Apply
                      </button>
                    </div>
                    {promoApplied && (
                      <p className="font-black text-xs text-black mt-2 uppercase">
                        ✓ 10% discount applied!
                      </p>
                    )}
                  </div>

                  {/* Totals */}
                  <div className="space-y-3 mb-6 pb-6 border-b-4 border-black">
                    <div className="flex justify-between font-bold text-sm">
                      <span className="text-black/60 uppercase">Subtotal</span>
                      <span>₹{subtotal.toLocaleString('en-IN')}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between font-bold text-sm text-black">
                        <span className="uppercase">Discount</span>
                        <span>−₹{discount.toLocaleString('en-IN')}</span>
                      </div>
                    )}
                    <div className="flex justify-between font-black text-2xl">
                      <span>Total</span>
                      <span>₹{total.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  <Link
                    href="/checkout"
                    className="
                      block w-full bg-black border-4 border-black text-white font-black text-base uppercase
                      py-5 text-center mb-4
                      shadow-neo-md
                      hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px]
                      transition-all duration-100
                    "
                  >
                    Proceed to Checkout →
                  </Link>

                  {/* Trust badges */}
                  <div className="flex items-center justify-center gap-4 pt-4 border-t-4 border-black">
                    <div className="flex items-center gap-1.5 font-bold text-xs uppercase">
                      <Lock className="h-3.5 w-3.5" strokeWidth={3} />
                      SSL Secured
                    </div>
                    <div className="flex items-center gap-1.5 font-bold text-xs uppercase">
                      <ShieldCheck className="h-3.5 w-3.5" strokeWidth={3} />
                      Safe Checkout
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  )
}

export default CartPage

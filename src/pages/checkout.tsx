'use client'
import React, { useState } from 'react'
import type { NextPage } from 'next'
import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Lock, Tag, ChevronRight, ChevronDown } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { useCart } from '@/lib/cart'
import { getSavePct } from '@/lib/data'

type Step = 'details' | 'delivery' | 'payment'

const STEPS: { id: Step; label: string }[] = [
  { id: 'details',  label: 'Customer details' },
  { id: 'delivery', label: 'Delivery method' },
  { id: 'payment',  label: 'Payment' },
]

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Jammu & Kashmir', 'Ladakh', 'Puducherry',
]

function StepCrumb({ current }: { current: Step }) {
  const currentIdx = STEPS.findIndex(s => s.id === current)
  return (
    <nav className="flex items-center gap-0 mb-10">
      {STEPS.map((step, i) => {
        const done    = i < currentIdx
        const active  = i === currentIdx
        const pending = i > currentIdx
        return (
          <React.Fragment key={step.id}>
            <span className={[
              'font-black text-sm uppercase tracking-wide',
              done    ? 'text-neo-accent' : '',
              active  ? 'text-black underline decoration-4 underline-offset-4' : '',
              pending ? 'text-black/30' : '',
            ].join(' ')}>
              {step.label}
            </span>
            {i < STEPS.length - 1 && (
              <ChevronRight className="mx-3 h-4 w-4 text-black/30 flex-shrink-0" strokeWidth={3} />
            )}
          </React.Fragment>
        )
      })}
    </nav>
  )
}

function FieldLabel({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="block font-black text-xs uppercase tracking-widest mb-1.5">
      {children}
    </label>
  )
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className="
        w-full h-12 border-4 border-black bg-white
        px-4 font-bold text-sm placeholder:text-black/30
        focus:outline-none focus:bg-neo-secondary
        transition-colors duration-100
      "
    />
  )
}

function Select(props: React.SelectHTMLAttributes<HTMLSelectElement> & { children: React.ReactNode }) {
  return (
    <div className="relative">
      <select
        {...props}
        className="
          w-full h-12 border-4 border-black bg-white
          px-4 pr-10 font-bold text-sm appearance-none cursor-pointer
          focus:outline-none focus:bg-neo-secondary
          transition-colors duration-100
        "
      />
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none" strokeWidth={3} />
    </div>
  )
}

const categoryEmoji: Record<string, string> = {
  career: '🚀', consulting: '💼', competition: '🏆', analytics: '📊', bundle: '⭐',
}

const CheckoutPage: NextPage = () => {
  const router = useRouter()
  const { items } = useCart()
  const [step, setStep] = useState<Step>('details')
  const [promoCode, setPromoCode] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const [showPromo, setShowPromo] = useState(false)

  const [form, setForm] = useState({
    email: '', firstName: '', lastName: '', phone: '',
    country: 'India', address: '', city: '', region: 'Maharashtra', zip: '',
  })

  const set = (field: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm(prev => ({ ...prev, [field]: e.target.value }))

  const subtotal   = items.reduce((s, i) => s + i.course.price, 0)
  const discount   = promoApplied ? Math.round(subtotal * 0.1) : 0
  const total      = subtotal - discount

  const handleContinue = () => {
    if (step === 'details')  setStep('delivery')
    if (step === 'delivery') setStep('payment')
    if (step === 'payment')  router.push('/success')
  }

  return (
    <>
      <Head><title>Secure Checkout — MBA Partner</title></Head>

      {/* Minimal checkout nav */}
      <header className="sticky top-0 z-50 bg-black border-b-4 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/">
            <span className="
              inline-block bg-neo-accent border-4 border-neo-accent
              px-4 py-1.5 font-black text-black text-base uppercase tracking-tight
              shadow-[3px_3px_0px_0px_#fff]
            ">
              MBA Partner
            </span>
          </Link>
          <div className="flex items-center gap-3 text-white font-bold text-sm">
            <Lock className="h-4 w-4 text-neo-accent" strokeWidth={3} />
            <span className="uppercase tracking-widest font-black text-neo-accent">Secure Checkout</span>
          </div>
        </div>
      </header>

      <main className="bg-neo-bg min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

          {/* Top bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-10">
            <Link
              href="/#programs"
              className="font-black text-sm uppercase tracking-wide border-b-4 border-black hover:border-neo-accent hover:text-neo-accent transition-colors duration-100"
            >
              ← Continue Browsing
            </Link>
            <p className="font-bold text-sm text-black/50">
              Have an account?{' '}
              <Link href="/login" className="font-black text-black underline decoration-2 underline-offset-2 hover:text-neo-accent transition-colors">
                Log in
              </Link>
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

            {/* ── Left: form ─────────────────────────────────────────── */}
            <div className="lg:col-span-3">
              <StepCrumb current={step} />

              {/* STEP 1 — Customer + Delivery details */}
              {step === 'details' && (
                <div className="space-y-10">

                  {/* Customer details */}
                  <div className="border-4 border-black bg-white shadow-neo-md p-8">
                    <h2 className="font-black text-xl uppercase mb-6 pb-4 border-b-4 border-black">
                      Customer details
                    </h2>
                    <div className="space-y-5">
                      <div>
                        <FieldLabel htmlFor="email">Email *</FieldLabel>
                        <Input id="email" type="email" value={form.email} onChange={set('email')} placeholder="you@college.edu" required />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <FieldLabel htmlFor="firstName">First name *</FieldLabel>
                          <Input id="firstName" type="text" value={form.firstName} onChange={set('firstName')} placeholder="Arjun" required />
                        </div>
                        <div>
                          <FieldLabel htmlFor="lastName">Last name *</FieldLabel>
                          <Input id="lastName" type="text" value={form.lastName} onChange={set('lastName')} placeholder="Sharma" required />
                        </div>
                      </div>
                      <div>
                        <FieldLabel htmlFor="phone">Phone *</FieldLabel>
                        <Input id="phone" type="tel" value={form.phone} onChange={set('phone')} placeholder="+91 98765 43210" required />
                      </div>
                    </div>
                  </div>

                  {/* Delivery details */}
                  <div className="border-4 border-black bg-white shadow-neo-md p-8">
                    <h2 className="font-black text-xl uppercase mb-6 pb-4 border-b-4 border-black">
                      Delivery details
                    </h2>
                    <div className="space-y-5">
                      <div>
                        <FieldLabel htmlFor="country">Country / Region *</FieldLabel>
                        <Select id="country" value={form.country} onChange={set('country')}>
                          <option>India</option>
                        </Select>
                      </div>
                      <div>
                        <FieldLabel htmlFor="address">Address *</FieldLabel>
                        <Input id="address" type="text" value={form.address} onChange={set('address')} placeholder="123, Street Name" required />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <FieldLabel htmlFor="city">City *</FieldLabel>
                          <Input id="city" type="text" value={form.city} onChange={set('city')} placeholder="Mumbai" required />
                        </div>
                        <div>
                          <FieldLabel htmlFor="region">Region *</FieldLabel>
                          <Select id="region" value={form.region} onChange={set('region')}>
                            {INDIAN_STATES.map(s => <option key={s}>{s}</option>)}
                          </Select>
                        </div>
                      </div>
                      <div className="sm:w-1/2">
                        <FieldLabel htmlFor="zip">Zip / Postal code *</FieldLabel>
                        <Input id="zip" type="text" value={form.zip} onChange={set('zip')} placeholder="400001" required />
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleContinue}
                    className="
                      w-full bg-neo-accent border-4 border-black font-black text-base uppercase
                      py-5 shadow-neo-md
                      active:shadow-none active:translate-x-[4px] active:translate-y-[4px]
                      transition-all duration-100
                    "
                  >
                    Continue →
                  </button>
                </div>
              )}

              {/* STEP 2 — Delivery method */}
              {step === 'delivery' && (
                <div className="space-y-6">
                  <div className="border-4 border-black bg-white shadow-neo-md p-8">
                    <h2 className="font-black text-xl uppercase mb-6 pb-4 border-b-4 border-black">
                      Delivery method
                    </h2>

                    {/* Digital delivery only */}
                    <label className="
                      flex items-center gap-5 border-4 border-black bg-neo-secondary p-5 cursor-pointer
                      shadow-neo-sm
                    ">
                      <div className="w-5 h-5 border-4 border-black bg-neo-accent flex-shrink-0 flex items-center justify-center">
                        <div className="w-2 h-2 bg-black" />
                      </div>
                      <div>
                        <p className="font-black text-base uppercase">Digital Delivery</p>
                        <p className="font-bold text-sm text-black/60 mt-0.5">
                          Instant access via email + student portal. No physical delivery.
                        </p>
                      </div>
                      <span className="ml-auto font-black text-base uppercase">Free</span>
                    </label>
                  </div>

                  <button
                    onClick={handleContinue}
                    className="
                      w-full bg-neo-accent border-4 border-black font-black text-base uppercase
                      py-5 shadow-neo-md
                      active:shadow-none active:translate-x-[4px] active:translate-y-[4px]
                      transition-all duration-100
                    "
                  >
                    Continue to Payment →
                  </button>
                </div>
              )}

              {/* STEP 3 — Payment */}
              {step === 'payment' && (
                <div className="space-y-6">
                  <div className="border-4 border-black bg-white shadow-neo-md p-8">
                    <h2 className="font-black text-xl uppercase mb-6 pb-4 border-b-4 border-black">
                      Payment
                    </h2>

                    <div className="border-4 border-black border-dashed bg-neo-bg p-10 text-center mb-6">
                      <p className="font-black text-lg uppercase mb-2">Razorpay Payment Gateway</p>
                      <p className="font-bold text-sm text-black/50 mb-6">
                        Accepts UPI · Cards · Net Banking · EMI
                      </p>
                      <div className="flex flex-wrap gap-3 justify-center">
                        {['UPI', 'Visa', 'Mastercard', 'Rupay', 'Net Banking', 'EMI'].map(m => (
                          <span key={m} className="border-4 border-black px-4 py-2 font-black text-xs uppercase bg-white shadow-neo-sm">
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 font-bold text-xs text-black/50 uppercase tracking-wide">
                      <Lock className="h-3.5 w-3.5" strokeWidth={3} />
                      Your payment info is encrypted and secure
                    </div>
                  </div>

                  <button
                    onClick={handleContinue}
                    className="
                      w-full bg-black border-4 border-black text-white font-black text-base uppercase
                      py-5 shadow-neo-md
                      active:shadow-none active:translate-x-[4px] active:translate-y-[4px]
                      transition-all duration-100
                    "
                  >
                    Pay ₹{total.toLocaleString('en-IN')} →
                  </button>
                </div>
              )}
            </div>

            {/* ── Right: order summary ────────────────────────────────── */}
            <aside className="lg:col-span-2">
              <div className="border-4 border-black bg-white shadow-neo-xl sticky top-24">

                {/* Header */}
                <div className="border-b-4 border-black px-6 py-5 bg-black">
                  <h2 className="font-black text-base uppercase text-white">
                    Order summary
                    <span className="ml-2 bg-neo-accent border-2 border-white text-black font-black text-xs px-2 py-0.5">
                      {items.length} item{items.length !== 1 ? 's' : ''}
                    </span>
                  </h2>
                </div>

                {/* Items */}
                <div className="divide-y-4 divide-black">
                  {items.length === 0 ? (
                    <div className="px-6 py-8 text-center">
                      <p className="font-black text-sm uppercase text-black/40">Your cart is empty</p>
                      <Link href="/#programs" className="mt-3 inline-block font-black text-sm uppercase text-neo-accent border-b-2 border-neo-accent">
                        Browse Programs
                      </Link>
                    </div>
                  ) : (
                    items.map(({ course }) => {
                      const savePct = getSavePct(course.price, course.originalPrice)
                      return (
                        <div key={course.id} className="flex gap-4 px-6 py-5">
                          {/* Thumbnail */}
                          <div className="
                            w-16 h-16 flex-shrink-0 border-4 border-black bg-neo-muted
                            flex items-center justify-center text-2xl
                          ">
                            {categoryEmoji[course.category] ?? '📚'}
                          </div>

                          <div className="flex-1 min-w-0">
                            <p className="font-black text-sm uppercase leading-tight mb-1">
                              {course.title}
                            </p>

                            {/* Selections (domain, type, etc.) */}
                            {Object.entries(
                              items.find(i => i.course.id === course.id)?.selections ?? {}
                            ).filter(([, v]) => v).map(([k, v]) => (
                              <p key={k} className="font-bold text-xs text-black/50 uppercase">{k}: {v}</p>
                            ))}

                            <div className="flex items-center gap-2 mt-2 flex-wrap">
                              {savePct > 0 && (
                                <span className="line-through text-black/30 font-bold text-xs">
                                  ₹{course.originalPrice.toLocaleString('en-IN')}
                                </span>
                              )}
                              <span className="font-black text-base">
                                ₹{course.price.toLocaleString('en-IN')}
                              </span>
                              {savePct > 0 && (
                                <span className="bg-neo-accent border-2 border-black px-1.5 font-black text-xs">
                                  −{savePct}%
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex-shrink-0 font-bold text-xs text-black/40 uppercase self-start pt-1">
                            Qty: 1
                          </div>
                        </div>
                      )
                    })
                  )}
                </div>

                {/* Promo code */}
                <div className="border-t-4 border-black px-6 py-5">
                  <button
                    onClick={() => setShowPromo(v => !v)}
                    className="flex items-center gap-2 font-black text-sm uppercase tracking-wide w-full text-left hover:text-neo-accent transition-colors"
                  >
                    <Tag className="h-4 w-4" strokeWidth={3} />
                    Enter a promo code
                    <ChevronDown className={`ml-auto h-4 w-4 transition-transform duration-200 ${showPromo ? 'rotate-180' : ''}`} strokeWidth={3} />
                  </button>

                  {showPromo && (
                    <div className="flex gap-0 mt-4">
                      <input
                        type="text"
                        value={promoCode}
                        onChange={e => setPromoCode(e.target.value)}
                        placeholder="Promo code"
                        className="
                          flex-1 h-12 border-4 border-r-0 border-black bg-white
                          px-4 font-bold text-sm uppercase placeholder:text-black/30
                          focus:outline-none focus:bg-neo-secondary transition-colors
                        "
                      />
                      <button
                        onClick={() => { if (promoCode) setPromoApplied(true) }}
                        className="
                          border-4 border-black bg-black text-white font-black text-sm uppercase
                          px-5 h-12 flex-shrink-0 hover:bg-zinc-900 transition-colors
                        "
                      >
                        Apply
                      </button>
                    </div>
                  )}

                  {promoApplied && (
                    <p className="font-black text-xs uppercase text-neo-accent mt-2">✓ 10% discount applied</p>
                  )}
                </div>

                {/* Totals */}
                <div className="border-t-4 border-black px-6 py-5 space-y-3">
                  <div className="flex justify-between font-bold text-sm">
                    <span className="text-black/60 uppercase">Subtotal</span>
                    <span>₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between font-bold text-sm">
                      <span className="text-black/60 uppercase">Discount</span>
                      <span>−₹{discount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-sm">
                    <span className="text-black/60 uppercase">Delivery</span>
                    <span className="font-black">Free</span>
                  </div>
                  <div className="flex justify-between font-black text-xl border-t-4 border-black pt-3">
                    <span>Total</span>
                    <span>₹{total.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Trust row */}
                <div className="border-t-4 border-black px-6 py-4 bg-neo-bg flex items-center gap-2">
                  <Lock className="h-4 w-4 flex-shrink-0" strokeWidth={3} />
                  <span className="font-bold text-xs uppercase tracking-wide text-black/50">
                    Secure checkout · SSL encrypted · Razorpay
                  </span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </>
  )
}

export default CheckoutPage

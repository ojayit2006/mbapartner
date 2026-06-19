import type { NextPage } from 'next'
import Head from 'next/head'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { TestimonialCard } from '@/components/cards/TestimonialCard'
import { testimonials } from '@/lib/data'

const SuccessStoriesPage: NextPage = () => (
  <>
    <Head>
      <title>Success Stories — MBA Partner</title>
      <meta name="description" content="Real results from real MBA students." />
    </Head>

    <Navbar />

    <main className="bg-neo-bg min-h-screen">
      <section className="border-b-4 border-black bg-neo-accent py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block bg-black border-4 border-black px-4 py-1.5 font-black text-xs uppercase tracking-widest text-white mb-6 shadow-neo-md">
            Student Outcomes
          </span>
          <h1 className="font-black text-5xl sm:text-6xl uppercase text-black leading-tight">
            Real Students.<br />Real Results.
          </h1>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map(t => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        </div>
      </section>
    </main>

    <Footer />
  </>
)

export default SuccessStoriesPage

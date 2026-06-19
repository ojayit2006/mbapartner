import type { NextPage } from 'next'
import Head from 'next/head'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { MentorCard } from '@/components/cards/MentorCard'
import { mentors } from '@/lib/data'

const MentorsPage: NextPage = () => (
  <>
    <Head>
      <title>Mentors — MBA Partner</title>
      <meta name="description" content="Learn from IIM alumni who've been where you want to go." />
    </Head>

    <Navbar />

    <main className="bg-neo-bg min-h-screen">
      <section className="border-b-4 border-black bg-black py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block bg-neo-accent border-4 border-white px-4 py-1.5 font-black text-xs uppercase tracking-widest mb-6 shadow-[4px_4px_0px_0px_#fff]">
            IIM Alumni
          </span>
          <h1 className="font-black text-5xl sm:text-6xl uppercase text-white leading-tight">
            Learn From Those<br />
            <span className="text-neo-accent">Who've Been There</span>
          </h1>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {mentors.map(mentor => (
              <MentorCard key={mentor.id} mentor={mentor} />
            ))}
          </div>
        </div>
      </section>
    </main>

    <Footer />
  </>
)

export default MentorsPage

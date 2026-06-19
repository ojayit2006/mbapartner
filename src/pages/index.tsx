import type { GetStaticProps, InferGetStaticPropsType, NextPage } from 'next'
import Head from 'next/head'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/sections/Hero'
import { FeaturedPrograms } from '@/components/sections/FeaturedPrograms'
import { getAllCourses } from '@/lib/db'
import type { Course } from '@/lib/data'

interface HomeProps {
  courses: Course[]
}

const Home: NextPage<InferGetStaticPropsType<typeof getStaticProps>> = ({ courses }) => {
  return (
    <>
      <Head>
        <title>MBA Partner — Accelerate Your MBA Career</title>
        <meta
          name="description"
          content="Placement Bootcamps, Live Projects, Case Competitions, and Industry Certifications — built by IIM Alumni for serious MBA candidates."
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar />

      <main>
        <Hero />
        <FeaturedPrograms courses={courses} />
      </main>

      <Footer />
    </>
  )
}

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  const courses = await getAllCourses()
  return { props: { courses }, revalidate: 60 }
}

export default Home

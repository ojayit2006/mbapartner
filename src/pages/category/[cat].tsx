import type { GetStaticPaths, GetStaticProps, NextPage } from 'next'
import Head from 'next/head'
import Link from 'next/link'
import { ChevronRight, ArrowLeft } from 'lucide-react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CourseCard } from '@/components/cards/CourseCard'
import { FinalCTA } from '@/components/sections/FinalCTA'
import { categories, Category, Course, CourseCategory } from '@/lib/data'
import { getCoursesByCategory } from '@/lib/db'

interface Props {
  category: Category
  courses: Course[]
}

const CategoryPage: NextPage<Props> = ({ category, courses }) => {
  return (
    <>
      <Head>
        <title>{category.label} — MBA Partner</title>
        <meta name="description" content={category.description} />
      </Head>

      <Navbar />

      <main>
        {/* Breadcrumb */}
        <div className="bg-neo-bg border-b-4 border-black py-3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-2 font-bold text-sm uppercase tracking-wide text-black/50">
              <Link href="/" className="hover:text-black transition-colors">Home</Link>
              <ChevronRight className="h-4 w-4" strokeWidth={3} />
              <span className="text-black">{category.label}</span>
            </nav>
          </div>
        </div>

        {/* Category hero */}
        <section
          className="border-b-4 border-black py-20"
          style={{ backgroundColor: category.colorAccent }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href="/#programs"
              className="
                inline-flex items-center gap-2 border-4 border-black bg-white
                px-4 py-2 font-black text-sm uppercase shadow-neo-sm mb-8
                hover:-translate-y-0.5 hover:shadow-neo-md transition-all duration-100
              "
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={3} />
              All Programs
            </Link>

            <div className="flex items-start gap-6 mb-6">
              <span className="
                border-4 border-black bg-white shadow-neo-md
                p-4 font-black text-5xl
              ">
                {category.icon}
              </span>
              <div>
                <h1 className="font-black text-5xl sm:text-6xl uppercase text-black leading-tight mb-2">
                  {category.label}
                </h1>
                <span className="
                  inline-block border-4 border-black bg-white shadow-neo-sm
                  px-4 py-1.5 font-black text-sm uppercase tracking-widest
                ">
                  {courses.length} Program{courses.length !== 1 ? 's' : ''}
                </span>
              </div>
            </div>

            <p className="font-bold text-xl text-black/70 max-w-2xl leading-relaxed">
              {category.description}
            </p>
          </div>
        </section>

        {/* Programs grid */}
        <section className="bg-neo-bg py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {courses.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {courses.map(course => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            ) : (
              <div className="border-4 border-black bg-white p-16 text-center shadow-neo-md">
                <p className="font-black text-2xl uppercase">Coming Soon</p>
                <p className="font-bold text-black/60 mt-2">New programs in this track are on the way.</p>
              </div>
            )}
          </div>
        </section>

        <FinalCTA />
      </main>

      <Footer />
    </>
  )
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: categories.map(c => ({ params: { cat: c.id } })),
  fallback: false,
})

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const cat = params?.cat as CourseCategory
  const category = categories.find(c => c.id === cat)
  if (!category) return { notFound: true }
  const courses = await getCoursesByCategory(cat)
  return { props: { category, courses }, revalidate: 60 }
}

export default CategoryPage

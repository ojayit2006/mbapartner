import { supabase } from './supabase'
import {
  Course, Mentor, Testimonial, FAQ,
  courses as staticCourses,
  mentors as staticMentors,
  testimonials as staticTestimonials,
  faqs as staticFaqs,
  categories as staticCategories,
} from './data'

type Row = Record<string, unknown>

/* ─── Row → TS mappers ───────────────────────────────────────── */

function rowToCourse(r: Row): Course {
  return {
    id:              r.id as string,
    slug:            r.slug as string,
    title:           r.title as string,
    shortTitle:      (r.short_title as string) ?? '',
    category:        r.category as Course['category'],
    ...(r.badge != null ? { badge: r.badge as Course['badge'] } : {}),
    description:     (r.description as string) ?? '',
    longDescription: (r.long_description as string) ?? '',
    duration:        (r.duration as string) ?? '',
    projectCount:    (r.project_count as number) ?? 0,
    mentorCount:     (r.mentor_count as number) ?? 0,
    sessionCount:    (r.session_count as number) ?? 0,
    price:           r.price as number,
    originalPrice:   r.original_price as number,
    thumbnail:       (r.thumbnail as string) ?? '',
    isPopular:       (r.is_popular as boolean) ?? false,
    isFeatured:      (r.is_featured as boolean) ?? false,
    outcomes:        (r.outcomes as string[]) ?? [],
    curriculum:      (r.curriculum as Course['curriculum']) ?? [],
    mentorIds:       (r.mentor_ids as string[]) ?? [],
    tags:            (r.tags as string[]) ?? [],
    targetAudience:  (r.target_audience as string[]) ?? [],
    ...(r.variants != null ? { variants: r.variants as Course['variants'] } : {}),
  }
}

function rowToMentor(r: Row): Mentor {
  return {
    id:          r.id as string,
    name:        r.name as string,
    photo:       (r.photo as string) ?? '',
    almaMater:   (r.alma_mater as string) ?? '',
    currentRole: (r.job_title as string) ?? '',
    company:     (r.company as string) ?? '',
    linkedin:    (r.linkedin as string) ?? '',
    bio:         (r.bio as string) ?? '',
    courseIds:   (r.course_ids as string[]) ?? [],
  }
}

function rowToTestimonial(r: Row): Testimonial {
  return {
    id:              r.id as string,
    studentName:     r.student_name as string,
    college:         (r.college as string) ?? '',
    photo:           (r.photo as string) ?? '',
    quote:           r.quote as string,
    linkedin:        (r.linkedin as string) ?? '',
    programEnrolled: (r.program_enrolled as string) ?? '',
    outcome:         (r.outcome as string) ?? '',
  }
}

function rowToFaq(r: Row): FAQ {
  return {
    id:       r.id as string,
    question: r.question as string,
    answer:   r.answer as string,
    scope:    (r.scope as FAQ['scope']) ?? 'global',
  }
}

/* ─── DB fetch functions (fall back to static data if Supabase not configured) ─ */

export async function getAllCourses(): Promise<Course[]> {
  if (!supabase) return staticCourses
  const { data, error } = await supabase
    .from('courses')
    .select('*')
    .order('sort_order', { ascending: true })
  if (error || !data?.length) return staticCourses
  return data.map(rowToCourse)
}

export async function getCourseBySlug(slug: string): Promise<Course | undefined> {
  if (!supabase) return staticCourses.find(c => c.slug === slug)
  const { data, error } = await supabase
    .from('courses')
    .select('*')
    .eq('slug', slug)
    .single()
  if (error || !data) return staticCourses.find(c => c.slug === slug)
  return rowToCourse(data)
}

export async function getCoursesByCategory(category: string): Promise<Course[]> {
  if (!supabase) return staticCourses.filter(c => c.category === category)
  const { data, error } = await supabase
    .from('courses')
    .select('*')
    .eq('category', category)
    .order('sort_order', { ascending: true })
  if (error || !data?.length) return staticCourses.filter(c => c.category === category)
  return data.map(rowToCourse)
}

export async function getMentorsByIds(ids: string[]): Promise<Mentor[]> {
  if (!supabase || !ids.length) return staticMentors.filter(m => ids.includes(m.id))
  const { data, error } = await supabase
    .from('mentors')
    .select('*')
    .in('id', ids)
  if (error || !data?.length) return staticMentors.filter(m => ids.includes(m.id))
  return data.map(rowToMentor)
}

export async function getAllTestimonials(): Promise<Testimonial[]> {
  if (!supabase) return staticTestimonials
  const { data, error } = await supabase
    .from('testimonials')
    .select('*')
    .order('created_at', { ascending: true })
  if (error || !data?.length) return staticTestimonials
  return data.map(rowToTestimonial)
}

export async function getAllFaqs(scope: FAQ['scope'] = 'global'): Promise<FAQ[]> {
  if (!supabase) return staticFaqs.filter(f => f.scope === scope)
  const { data, error } = await supabase
    .from('faqs')
    .select('*')
    .eq('scope', scope)
    .order('sort_order', { ascending: true })
  if (error || !data?.length) return staticFaqs.filter(f => f.scope === scope)
  return data.map(rowToFaq)
}

export { staticCategories as getAllCategories }

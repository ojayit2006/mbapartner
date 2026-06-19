export type CourseCategory = 'career' | 'consulting' | 'competition' | 'analytics' | 'bundle'
export type CourseBadge = 'popular' | 'new' | 'limited'

export interface Course {
  id: string
  slug: string
  title: string
  shortTitle: string
  category: CourseCategory
  badge?: CourseBadge
  description: string
  longDescription: string
  duration: string
  projectCount: number
  mentorCount: number
  sessionCount: number
  price: number
  originalPrice: number
  thumbnail: string
  isPopular?: boolean
  isFeatured?: boolean
  outcomes: string[]
  curriculum: { module: string; lessons: string[] }[]
  mentorIds: string[]
  tags: string[]
  targetAudience: string[]
  variants?: { label: string; options: string[] }[]
}

export interface Mentor {
  id: string
  name: string
  photo: string
  almaMater: string
  currentRole: string
  company: string
  linkedin: string
  bio: string
  courseIds: string[]
}

export interface Testimonial {
  id: string
  studentName: string
  college: string
  photo: string
  quote: string
  linkedin: string
  programEnrolled: string
  outcome: string
}

export interface FAQ {
  id: string
  question: string
  answer: string
  scope: 'global' | 'course' | 'checkout'
}

export interface Category {
  id: CourseCategory
  label: string
  description: string
  colorAccent: string
  icon: string
  programCount: number
}

/* ─── Courses ─────────────────────────────────────────────────── */

export const courses: Course[] = [
  {
    id: 'c1',
    slug: 'placements-bootcamp',
    title: 'Placements Bootcamp',
    shortTitle: 'Bootcamp',
    category: 'career',
    badge: 'popular',
    description: 'Our flagship end-to-end placement preparation program. CV, mock PIs, domain prep, and recruiter connects — all under one roof.',
    longDescription: 'The Placements Bootcamp is MBA Partner\'s most comprehensive career acceleration program. Built by IIM alumni who have cracked top consulting, FMCG, and banking roles, this bootcamp covers every aspect of MBA placement prep — from crafting a standout CV to dominating your final PI round.',
    duration: '2 Months',
    projectCount: 3,
    mentorCount: 4,
    sessionCount: 12,
    price: 7499,
    originalPrice: 7999,
    thumbnail: '/thumbnails/bootcamp.png',
    isPopular: true,
    isFeatured: true,
    outcomes: [
      'Placement-ready CV accepted by top recruiters',
      'Confidence in PI/GD rounds through 7 mock sessions',
      'Domain knowledge across Consulting, FMCG, Banking, and Tech',
      'Direct recruiter connects from our 200+ partner network',
    ],
    curriculum: [
      {
        module: 'Module 1 — CV & Personal Branding',
        lessons: ['CV frameworks used by IIM graduates', 'Power verbs & quantification', 'LinkedIn optimization', '1:1 CV review session'],
      },
      {
        module: 'Module 2 — Domain Knowledge',
        lessons: ['Consulting fundamentals', 'FMCG & marketing deep-dive', 'BFSI crash course', 'Tech sector primer'],
      },
      {
        module: 'Module 3 — Mock Interviews',
        lessons: ['7 mock PI sessions', 'GD simulation & feedback', 'Stress interview prep', 'Salary negotiation tactics'],
      },
    ],
    mentorIds: ['m1', 'm2', 'm3'],
    tags: ['CV', 'PI Prep', 'Domain', 'Mock GD'],
    targetAudience: ['First-year MBA students', 'Students targeting summer internships', 'Final year students preparing for placements'],
    variants: [
      { label: 'Type', options: ['Mini', 'Master (includes domain prep)'] },
    ],
  },
  {
    id: 'c2',
    slug: 'placements-bootcamp-case-combo',
    title: 'Placements Bootcamp + Case Competition Combo',
    shortTitle: 'Bootcamp + Case Combo',
    category: 'career',
    badge: 'popular',
    description: 'The Placements Bootcamp plus access to 30+ winning case competition PPTs and AIR 1 mentorship methodology.',
    longDescription: 'Combine the full Placements Bootcamp with our proven Case Competition track. This combo is designed for students who want to dominate both placement season and competition circuit.',
    duration: '2.5 Months',
    projectCount: 4,
    mentorCount: 5,
    sessionCount: 18,
    price: 9499,
    originalPrice: 9999,
    thumbnail: '/thumbnails/bootcamp-case-combo.png',
    isPopular: true,
    isFeatured: true,
    outcomes: [
      'Everything in Placements Bootcamp',
      'Access to 30+ winning case competition PPTs',
      'AIR 1 mentorship sessions',
      'Case competition team formation support',
    ],
    curriculum: [
      { module: 'Placements Bootcamp (Full)', lessons: ['See Bootcamp curriculum'] },
      { module: 'Case Competition Track', lessons: ['Case framework mastery', 'PPT structuring', 'Presentation delivery', 'Live competition simulation'] },
    ],
    mentorIds: ['m1', 'm2', 'm4'],
    tags: ['CV', 'Case Comps', 'Bundle', 'AIR 1'],
    targetAudience: ['Students targeting both placements and competitions', 'Aspirants for consulting roles'],
    variants: [
      { label: 'Type', options: ['Mini', 'Master (includes domain prep)'] },
    ],
  },
  {
    id: 'c3',
    slug: 'placements-bootcamp-premium',
    title: 'Placements Bootcamp — 2 Domain + Live Project',
    shortTitle: 'Bootcamp Premium',
    category: 'career',
    badge: 'limited',
    description: 'The ultimate placement bundle: Bootcamp + 2 domains + a live consulting project for your portfolio.',
    longDescription: 'For the student who wants every advantage: our flagship bootcamp combined with live project experience across two domains and deep domain specialisation.',
    duration: '3 Months',
    projectCount: 5,
    mentorCount: 6,
    sessionCount: 24,
    price: 11499,
    originalPrice: 11999,
    thumbnail: '/thumbnails/bootcamp-premium.png',
    isPopular: false,
    isFeatured: true,
    outcomes: [
      'Portfolio with 2 live consulting projects',
      'Placement-ready across 2 specialisations',
      'Full bootcamp + case competition coverage',
      'Priority recruiter introductions',
    ],
    curriculum: [
      { module: 'Placements Bootcamp (Full)', lessons: ['See Bootcamp curriculum'] },
      { module: 'Live Projects — 2 Domains', lessons: ['Domain 1 project (4 weeks)', 'Domain 2 project (4 weeks)', '16 live sessions', 'CV-ready deliverables'] },
    ],
    mentorIds: ['m1', 'm2', 'm3', 'm4'],
    tags: ['Bundle', 'Live Project', 'Premium', 'Portfolio'],
    targetAudience: ['Final year students wanting maximum competitive advantage', 'Students targeting top-tier consulting or FMCG'],
    variants: [
      { label: 'Type', options: ['Mini', 'Master (includes domain prep)'] },
    ],
  },
  {
    id: 'c4',
    slug: 'live-project-1-domain',
    title: 'Live Project — 1 Domain',
    shortTitle: 'Live Project 1D',
    category: 'consulting',
    badge: 'new',
    description: 'Work on a real consulting project with Prodmark Consultants. Choose from Consulting, Marketing, Finance, Operations, or HR.',
    longDescription: 'Gain hands-on experience working on an actual client project through our partnership with Prodmark Consultants Pvt. Ltd. You choose your domain, we match you with a live project, and you build portfolio-ready deliverables over 1–2 months.',
    duration: '1–2 Months',
    projectCount: 1,
    mentorCount: 2,
    sessionCount: 8,
    price: 4000,
    originalPrice: 4500,
    thumbnail: '/thumbnails/live-project-1d.png',
    isPopular: false,
    isFeatured: true,
    outcomes: [
      'Real client deliverable for your portfolio',
      'Domain expertise certificate from Prodmark',
      '8 live mentorship sessions',
      '10 CV points from real work',
    ],
    curriculum: [
      { module: 'Onboarding', lessons: ['Domain selection', 'Project briefing', 'Team assignment'] },
      { module: 'Live Project Execution', lessons: ['Client research', 'Analysis & insights', 'Deliverable creation', 'Presentation review'] },
    ],
    mentorIds: ['m2', 'm3'],
    tags: ['Live Project', 'Consulting', 'Portfolio', 'Certificate'],
    targetAudience: ['Students wanting real work experience', 'Aspirants needing CV-worthy projects', 'Anyone targeting consulting/analytics roles'],
    variants: [
      { label: 'Domain', options: ['Consulting', 'HR', 'Finance', 'Marketing', 'Operations', 'Prodman'] },
      { label: 'Duration', options: ['1 Month', '2 Months'] },
    ],
  },
  {
    id: 'c5',
    slug: 'live-project-2-domains',
    title: 'Live Project — 2 Domains',
    shortTitle: 'Live Project 2D',
    category: 'consulting',
    badge: 'popular',
    description: 'Choose any 2 domains and work on real projects across both. Maximum portfolio impact in 2 months.',
    longDescription: 'Double your portfolio impact. Work across two live client projects in different domains — perfect for students who want versatility or are still exploring which sector fits them best.',
    duration: '2 Months',
    projectCount: 2,
    mentorCount: 3,
    sessionCount: 16,
    price: 7500,
    originalPrice: 7999,
    thumbnail: '/thumbnails/live-project-2d.png',
    isPopular: true,
    isFeatured: false,
    outcomes: [
      '2 real client deliverables',
      'Experience across 2 industries/functions',
      '16 live sessions with mentors',
      '20+ CV points',
    ],
    curriculum: [
      { module: 'Domain 1 Project', lessons: ['Briefing', 'Research', 'Analysis', 'Delivery'] },
      { module: 'Domain 2 Project', lessons: ['Briefing', 'Research', 'Analysis', 'Delivery'] },
    ],
    mentorIds: ['m2', 'm3', 'm4'],
    tags: ['Live Project', 'Portfolio', '2 Domains', 'Consulting'],
    targetAudience: ['Students targeting versatile roles', 'Aspirants building multi-domain portfolios'],
    variants: [
      { label: 'Duration', options: ['1 Month', '2 Months'] },
      {
        label: 'Domain Combination',
        options: [
          'Consulting & Prodman',
          'Consulting & Finance',
          'Consulting & Marketing',
          'Consulting & Operations',
          'Consulting & HR',
          'Finance & Marketing',
          'Finance & Operations',
          'Finance & HR',
          'Finance & Prodman',
          'Marketing & Operations',
          'Marketing & Prodman',
          'Marketing & HR',
          'Prodman & Operations',
          'Prodman & HR',
          'HR & Operations',
        ],
      },
    ],
  },
  {
    id: 'c6',
    slug: 'case-competition-bootcamp',
    title: 'Case Competition Bootcamp',
    shortTitle: 'Case Bootcamp',
    category: 'competition',
    badge: 'popular',
    description: 'Access 30+ winning case competition PPTs, AIR 1 mentorship, and live case-cracking sessions to dominate competition circuit.',
    longDescription: 'Designed with insights from national case competition winners, this program gives you the exact frameworks, PPT structures, and presentation techniques that judges reward. Includes mentorship from AIR 1 ranked competitors.',
    duration: '1 Month',
    projectCount: 2,
    mentorCount: 2,
    sessionCount: 10,
    price: 8499,
    originalPrice: 8999,
    thumbnail: '/thumbnails/case-bootcamp.png',
    isPopular: true,
    isFeatured: true,
    outcomes: [
      '30+ winning case PPT templates',
      'AIR 1 mentorship sessions',
      'Case-cracking framework mastery',
      'Live competition simulation',
    ],
    curriculum: [
      { module: 'Frameworks & Approach', lessons: ['Issue tree thinking', 'MECE principles', 'Hypothesis-driven analysis', 'Data storytelling'] },
      { module: 'PPT Mastery', lessons: ['Slide architecture', 'Visual storytelling', '30 winning PPT decks', 'Design principles'] },
      { module: 'Presentation & Delivery', lessons: ['Judge Q&A prep', 'Team coordination', 'Live simulation', 'AIR 1 review session'] },
    ],
    mentorIds: ['m1', 'm4'],
    tags: ['Case Comps', 'AIR 1', 'PPT', 'Competition'],
    targetAudience: ['Students targeting national case competitions', 'Aspirants building consulting case skills'],
  },
  {
    id: 'c7',
    slug: 'case-competition-air1-mentorship',
    title: 'Dominating Case Competitions — AIR 1 Mentorship',
    shortTitle: 'AIR 1 Mentorship',
    category: 'competition',
    description: 'Intensive 1:1 and group mentorship with AIR 1 ranked case competition veterans. Limited seats per cohort.',
    longDescription: 'The most exclusive offering on MBA Partner. Direct mentorship from students who have achieved AIR 1 at national-level case competitions. Limited to 15 students per cohort to ensure personalised attention.',
    duration: '3 Weeks',
    projectCount: 1,
    mentorCount: 2,
    sessionCount: 5,
    price: 3499,
    originalPrice: 3999,
    thumbnail: '/thumbnails/air1-mentorship.png',
    isPopular: false,
    isFeatured: false,
    outcomes: [
      'Direct 1:1 session with AIR 1 mentor',
      'Custom feedback on your case approach',
      'Competition-specific strategy',
      '30 curated winning PPT decks',
    ],
    curriculum: [
      { module: 'Personal Strategy Session', lessons: ['Profile assessment', 'Competition selection', 'Team strategy'] },
      { module: 'Execution Mentorship', lessons: ['Live case review', 'PPT feedback', 'Delivery coaching', 'Final mock presentation'] },
    ],
    mentorIds: ['m4'],
    tags: ['AIR 1', 'Case Comps', '1:1 Mentorship', 'Premium'],
    targetAudience: ['Serious competition aspirants', 'Students targeting national-level case competitions'],
  },
  {
    id: 'c8',
    slug: 'advanced-excel-certification',
    title: 'Advanced Excel Certification',
    shortTitle: 'Excel Cert',
    category: 'analytics',
    description: 'Industry-level Excel skills for MBA students. Pivot tables, VLOOKUP, financial modelling, and real business datasets.',
    longDescription: 'Built for MBA students who need Excel as a superpower — not just a tool. Learn from industry experts who use Excel daily in consulting, finance, and operations roles.',
    duration: '3 Weeks',
    projectCount: 2,
    mentorCount: 1,
    sessionCount: 6,
    price: 1199,
    originalPrice: 1499,
    thumbnail: '/thumbnails/advanced-excel.png',
    isPopular: false,
    isFeatured: false,
    outcomes: [
      'Industry-recognised certification',
      'Real business dataset projects',
      'Financial modelling skills',
      'Dashboards and reporting automation',
    ],
    curriculum: [
      { module: 'Excel Foundations & Power Functions', lessons: ['VLOOKUP/XLOOKUP', 'INDEX-MATCH', 'IF/nested logic', 'Named ranges'] },
      { module: 'Data Analysis & Pivot Tables', lessons: ['Pivot tables mastery', 'Power Query intro', 'Data cleaning', 'Charts & visuals'] },
      { module: 'Financial Modelling', lessons: ['P&L model', 'Cash flow projections', 'Sensitivity analysis', 'Dashboard creation'] },
    ],
    mentorIds: ['m3'],
    tags: ['Excel', 'Analytics', 'Certification', 'Finance'],
    targetAudience: ['MBA students needing analytics skills', 'Finance/consulting aspirants', 'Students targeting data-heavy roles'],
  },
  {
    id: 'c9',
    slug: 'power-bi-certification',
    title: 'Power BI Certification',
    shortTitle: 'Power BI Cert',
    category: 'analytics',
    badge: 'new',
    description: 'Build real-time dynamic dashboards and master Power BI for career-focused analytics. Industry expert instructors.',
    longDescription: 'Power BI is now a standard requirement across consulting, FMCG, and tech roles. This certification course teaches you to build publish-ready dashboards that impress interviewers and add real CV weight.',
    duration: '3 Weeks',
    projectCount: 2,
    mentorCount: 1,
    sessionCount: 6,
    price: 1499,
    originalPrice: 1499,
    thumbnail: '/thumbnails/power-bi.png',
    isPopular: false,
    isFeatured: false,
    outcomes: [
      'Power BI certification',
      '3 dashboard projects for portfolio',
      'DAX formula mastery',
      'Real-time data connection skills',
    ],
    curriculum: [
      { module: 'Power BI Fundamentals', lessons: ['Interface & data import', 'Data modelling', 'Relationships', 'Basic visuals'] },
      { module: 'DAX & Advanced Analytics', lessons: ['DAX foundations', 'Calculated columns', 'Time intelligence', 'KPI cards'] },
      { module: 'Dashboard Design & Publishing', lessons: ['Design principles', 'Drill-through reports', 'Publishing to Power BI Service', 'Sharing & collaboration'] },
    ],
    mentorIds: ['m3'],
    tags: ['Power BI', 'Analytics', 'Dashboard', 'Certification'],
    targetAudience: ['MBA students targeting analytics/consulting', 'Students needing data visualisation skills'],
  },
  {
    id: 'c10',
    slug: 'all-in-one-combo',
    title: 'All-In-One Combo',
    shortTitle: 'All-In-One',
    category: 'bundle',
    badge: 'popular',
    description: 'The complete MBA Partner experience: Placements Bootcamp + 2 Month Live Project + Case Competition. Everything in one bundle.',
    longDescription: 'Built for students who are serious about dominating every aspect of MBA career — placements, competition circuit, and consulting portfolio. This is our flagship bundle and includes everything MBA Partner offers.',
    duration: '3.5 Months',
    projectCount: 5,
    mentorCount: 6,
    sessionCount: 35,
    price: 13999,
    originalPrice: 14500,
    thumbnail: '/thumbnails/all-in-one.png',
    isPopular: true,
    isFeatured: true,
    outcomes: [
      'Complete placement preparation (CV, PI, GD)',
      '2 live consulting projects for portfolio',
      'Case competition mastery with AIR 1 mentor',
      'Access to entire MBA Partner community',
      'Priority placement cell introductions',
    ],
    curriculum: [
      { module: 'Placements Bootcamp (Full)', lessons: ['See Bootcamp curriculum'] },
      { module: 'Live Projects — 2 Domains', lessons: ['See Live Project 2D curriculum'] },
      { module: 'Case Competition Track', lessons: ['See Case Bootcamp curriculum'] },
    ],
    mentorIds: ['m1', 'm2', 'm3', 'm4'],
    tags: ['Bundle', 'All-In-One', 'Premium', 'Flagship'],
    targetAudience: ['Students wanting maximum advantage', 'Anyone serious about top-tier MBA placements'],
  },
]

/* ─── Mentors ─────────────────────────────────────────────────── */

export const mentors: Mentor[] = [
  {
    id: 'm1',
    name: 'Arjun Sharma',
    photo: '/mentors/arjun.jpg',
    almaMater: 'IIM Calcutta',
    currentRole: 'Associate Consultant',
    company: 'McKinsey & Company',
    linkedin: 'https://linkedin.com',
    bio: 'Placed at McKinsey from IIM Calcutta. Led 50+ placement prep sessions and mentored students who have cracked BCG, Bain, and top FMCG roles.',
    courseIds: ['c1', 'c2', 'c3', 'c10'],
  },
  {
    id: 'm2',
    name: 'Priya Nair',
    photo: '/mentors/priya.jpg',
    almaMater: 'IIM Ahmedabad',
    currentRole: 'Brand Manager',
    company: 'Hindustan Unilever',
    linkedin: 'https://linkedin.com',
    bio: 'HUL Brand Manager from IIM-A. Leads live project mentorship across FMCG and marketing domains, with a track record of 100+ students placed.',
    courseIds: ['c1', 'c4', 'c5', 'c10'],
  },
  {
    id: 'm3',
    name: 'Rahul Mehta',
    photo: '/mentors/rahul.jpg',
    almaMater: 'IIM Bangalore',
    currentRole: 'VP — Analytics',
    company: 'Accenture',
    linkedin: 'https://linkedin.com',
    bio: 'Analytics and data specialist from IIM-B. Designed the Excel and Power BI certification curricula. Passionate about making data skills accessible to every MBA student.',
    courseIds: ['c1', 'c4', 'c5', 'c8', 'c9', 'c10'],
  },
  {
    id: 'm4',
    name: 'Sneha Gupta',
    photo: '/mentors/sneha.jpg',
    almaMater: 'IIM Lucknow',
    currentRole: 'Strategy Analyst',
    company: 'BCG',
    linkedin: 'https://linkedin.com',
    bio: 'AIR 1 at 3 national case competitions. Now mentors the next generation of case competition champions. Placed at BCG from IIM Lucknow.',
    courseIds: ['c2', 'c3', 'c6', 'c7', 'c10'],
  },
]

/* ─── Testimonials ────────────────────────────────────────────── */

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    studentName: 'Vikram Anand',
    college: 'MDI Gurgaon',
    photo: '/students/vikram.jpg',
    quote: 'MBA Partner\'s Placements Bootcamp was the single best investment I made during my MBA. Cracked Accenture Strategy in my first PI attempt.',
    linkedin: 'https://linkedin.com',
    programEnrolled: 'Placements Bootcamp',
    outcome: 'Placed at Accenture Strategy',
  },
  {
    id: 't2',
    studentName: 'Kavya Reddy',
    college: 'XLRI Jamshedpur',
    photo: '/students/kavya.jpg',
    quote: 'The live project gave me real deliverables to talk about in every interview. It\'s not just a certificate — it\'s actual work experience.',
    linkedin: 'https://linkedin.com',
    programEnrolled: 'Live Project — 2 Domains',
    outcome: 'Placed at Asian Paints Marketing',
  },
  {
    id: 't3',
    studentName: 'Rohan Desai',
    college: 'SIBM Pune',
    photo: '/students/rohan.jpg',
    quote: 'Won my first national case competition after just 3 weeks in the Case Bootcamp. Sneha ma\'am\'s mentorship was absolutely game-changing.',
    linkedin: 'https://linkedin.com',
    programEnrolled: 'Case Competition Bootcamp',
    outcome: 'AIR 2, Hult Prize Regional',
  },
  {
    id: 't4',
    studentName: 'Ananya Krishnan',
    college: 'ISB Hyderabad',
    photo: '/students/ananya.jpg',
    quote: 'The All-In-One Combo is exactly that — all-in-one. I walked into placement season with a polished CV, 2 live projects, and zero nerves.',
    linkedin: 'https://linkedin.com',
    programEnrolled: 'All-In-One Combo',
    outcome: 'Placed at Deloitte Consulting',
  },
  {
    id: 't5',
    studentName: 'Aryan Kapoor',
    college: 'SPJIMR Mumbai',
    photo: '/students/aryan.jpg',
    quote: 'Power BI course was exactly what I needed. 2 weeks in and I was building dashboards that my interviewers were genuinely impressed by.',
    linkedin: 'https://linkedin.com',
    programEnrolled: 'Power BI Certification',
    outcome: 'Placed at EY Analytics',
  },
  {
    id: 't6',
    studentName: 'Pooja Singh',
    college: 'IIM Kozhikode',
    photo: '/students/pooja.jpg',
    quote: 'As an IIM student, I thought I didn\'t need extra prep. I was wrong. The mock PI sessions exposed gaps I didn\'t even know I had.',
    linkedin: 'https://linkedin.com',
    programEnrolled: 'Placements Bootcamp',
    outcome: 'Placed at Marico Brand Management',
  },
]

/* ─── FAQs ────────────────────────────────────────────────────── */

export const faqs: FAQ[] = [
  {
    id: 'f1',
    question: 'Do I need prior MBA or work experience to join?',
    answer: 'No prior experience required. Our programs are designed specifically for MBA students and fresh graduates. Whether you\'re in your first semester or final year, we have a program that fits your stage.',
    scope: 'global',
  },
  {
    id: 'f2',
    question: 'Are sessions live or recorded?',
    answer: 'All group sessions are live (via Google Meet / Zoom) with recordings available for 30 days after each session. 1:1 mentorship sessions are scheduled at your convenience.',
    scope: 'global',
  },
  {
    id: 'f3',
    question: 'What placement support is provided?',
    answer: 'We provide CV reviews, mock PI sessions, GD simulations, and introductions to our network of 200+ recruiters. Our placement cell actively connects top-performing students with hiring partners.',
    scope: 'global',
  },
  {
    id: 'f4',
    question: 'Can I pay in installments?',
    answer: 'Yes. For programs above ₹5,000 we offer a 2-installment payment option. Select "Pay in 2 parts" at checkout. No additional fee or interest charged.',
    scope: 'global',
  },
  {
    id: 'f5',
    question: 'Is there a refund policy?',
    answer: 'We offer a 7-day no-questions-asked refund if you\'ve attended fewer than 2 sessions. Beyond that, we offer a course credit (valid for 6 months) in case of genuine circumstances.',
    scope: 'global',
  },
  {
    id: 'f6',
    question: 'How are live projects structured?',
    answer: 'Live projects run for 4–8 weeks. You\'ll be assigned to a real client project through Prodmark Consultants, attended weekly check-in sessions, and submit deliverables that become portfolio pieces.',
    scope: 'global',
  },
  {
    id: 'f7',
    question: 'What is the batch size?',
    answer: 'Group sessions typically have 20–30 students for healthy peer interaction. 1:1 sessions are individual. The AIR 1 Mentorship program is capped at 15 students per cohort.',
    scope: 'global',
  },
  {
    id: 'f8',
    question: 'Will I receive a certificate?',
    answer: 'Yes. All programs include a completion certificate from MBA Partner. Live Project participants also receive a project certificate from Prodmark Consultants Pvt. Ltd.',
    scope: 'global',
  },
]

/* ─── Categories ──────────────────────────────────────────────── */

export const categories: Category[] = [
  {
    id: 'career',
    label: 'Career Acceleration',
    description: 'Placement bootcamps, CV prep, mock PI, and everything you need to crack top-tier roles.',
    colorAccent: '#F5A623',
    icon: '🚀',
    programCount: 3,
  },
  {
    id: 'consulting',
    label: 'Consulting Track',
    description: 'Real live projects with actual client deliverables through Prodmark Consultants.',
    colorAccent: '#0D9488',
    icon: '💼',
    programCount: 2,
  },
  {
    id: 'competition',
    label: 'Competition Track',
    description: 'Case competition mastery with AIR 1 mentorship and 30+ winning PPT frameworks.',
    colorAccent: '#C4B5FD',
    icon: '🏆',
    programCount: 2,
  },
  {
    id: 'analytics',
    label: 'Analytics Track',
    description: 'Industry-standard Excel and Power BI certifications for data-driven MBA roles.',
    colorAccent: '#16A34A',
    icon: '📊',
    programCount: 2,
  },
]

/* ─── Helper utils ────────────────────────────────────────────── */

export function getSavePct(price: number, originalPrice: number): number {
  if (originalPrice <= price) return 0
  return Math.round(((originalPrice - price) / originalPrice) * 100)
}

export function getCoursesByCategory(cat: CourseCategory): Course[] {
  return courses.filter(c => c.category === cat)
}

export function getFeaturedCourses(): Course[] {
  return courses.filter(c => c.isFeatured)
}

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find(c => c.slug === slug)
}

export function getMentorById(id: string): Mentor | undefined {
  return mentors.find(m => m.id === id)
}

export const STATS = [
  { value: '5,000+', label: 'Students Enrolled' },
  { value: '200+',   label: 'Recruiter Partners' },
  { value: '1,000+', label: 'Placements' },
  { value: '50+',    label: 'Industry Mentors' },
]

export const RECRUITERS = [
  'McKinsey', 'BCG', 'Bain', 'Accenture', 'Deloitte',
  'HUL', 'Marico', 'Asian Paints', 'JP Morgan', 'Goldman Sachs',
]

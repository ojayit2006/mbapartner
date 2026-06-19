-- ============================================================
-- MBA Partner — Supabase Schema + Seed
-- Run this in: Supabase Dashboard → SQL Editor → New Query
-- ============================================================

-- ── Tables ──────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.courses (
  id              TEXT PRIMARY KEY,
  slug            TEXT UNIQUE NOT NULL,
  title           TEXT NOT NULL,
  short_title     TEXT,
  category        TEXT NOT NULL,
  badge           TEXT,
  description     TEXT,
  long_description TEXT,
  duration        TEXT,
  project_count   INT  DEFAULT 0,
  mentor_count    INT  DEFAULT 0,
  session_count   INT  DEFAULT 0,
  price           INT  NOT NULL,
  original_price  INT  NOT NULL,
  thumbnail       TEXT,
  is_popular      BOOLEAN DEFAULT false,
  is_featured     BOOLEAN DEFAULT false,
  outcomes        TEXT[],
  curriculum      JSONB,
  mentor_ids      TEXT[],
  tags            TEXT[],
  target_audience TEXT[],
  variants        JSONB,
  sort_order      INT  DEFAULT 0,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.mentors (
  id           TEXT PRIMARY KEY,
  name         TEXT NOT NULL,
  photo        TEXT,
  alma_mater   TEXT,
  job_title    TEXT,
  company      TEXT,
  linkedin     TEXT,
  bio          TEXT,
  course_ids   TEXT[],
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.testimonials (
  id               TEXT PRIMARY KEY,
  student_name     TEXT NOT NULL,
  college          TEXT,
  photo            TEXT,
  quote            TEXT NOT NULL,
  linkedin         TEXT,
  program_enrolled TEXT,
  outcome          TEXT,
  created_at       TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.faqs (
  id         TEXT PRIMARY KEY,
  question   TEXT NOT NULL,
  answer     TEXT NOT NULL,
  scope      TEXT DEFAULT 'global',
  sort_order INT  DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── Row Level Security (public read) ───────────────────────

ALTER TABLE public.courses      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mentors      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs         ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public read courses') THEN
    CREATE POLICY "Public read courses" ON public.courses FOR SELECT USING (true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public read mentors') THEN
    CREATE POLICY "Public read mentors" ON public.mentors FOR SELECT USING (true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public read testimonials') THEN
    CREATE POLICY "Public read testimonials" ON public.testimonials FOR SELECT USING (true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public read faqs') THEN
    CREATE POLICY "Public read faqs" ON public.faqs FOR SELECT USING (true);
  END IF;
END $$;

-- ── Seed: Courses ──────────────────────────────────────────

INSERT INTO public.courses
  (id, slug, title, short_title, category, badge, description, long_description,
   duration, project_count, mentor_count, session_count, price, original_price,
   thumbnail, is_popular, is_featured, outcomes, curriculum, mentor_ids, tags, target_audience, variants, sort_order)
VALUES

('c1','placements-bootcamp','Placements Bootcamp','Bootcamp','career','popular',
 'Our flagship end-to-end placement preparation program. CV, mock PIs, domain prep, and recruiter connects — all under one roof.',
 'The Placements Bootcamp is MBA Partner''s most comprehensive career acceleration program.',
 '2 Months',3,4,12,7499,7999,'/thumbnails/bootcamp.png',true,true,
 ARRAY['Placement-ready CV accepted by top recruiters','Confidence in PI/GD rounds through 7 mock sessions','Domain knowledge across Consulting, FMCG, Banking, and Tech','Direct recruiter connects from our 200+ partner network'],
 '[{"module":"Module 1 — CV & Personal Branding","lessons":["CV frameworks used by IIM graduates","Power verbs & quantification","LinkedIn optimization","1:1 CV review session"]},{"module":"Module 2 — Domain Knowledge","lessons":["Consulting fundamentals","FMCG & marketing deep-dive","BFSI crash course","Tech sector primer"]},{"module":"Module 3 — Mock Interviews","lessons":["7 mock PI sessions","GD simulation & feedback","Stress interview prep","Salary negotiation tactics"]}]'::jsonb,
 ARRAY['m1','m2','m3'],ARRAY['CV','PI Prep','Domain','Mock GD'],
 ARRAY['First-year MBA students','Students targeting summer internships','Final year students preparing for placements'],
 '[{"label":"Type","options":["Mini","Master (includes domain prep)"]}]'::jsonb, 1),

('c2','placements-bootcamp-case-combo','Placements Bootcamp + Case Competition Combo','Bootcamp + Case Combo','career','popular',
 'The Placements Bootcamp plus access to 30+ winning case competition PPTs and AIR 1 mentorship methodology.',
 'Combine the full Placements Bootcamp with our proven Case Competition track.',
 '2.5 Months',4,5,18,9499,9999,'/thumbnails/bootcamp-case-combo.png',true,true,
 ARRAY['Everything in Placements Bootcamp','Access to 30+ winning case competition PPTs','AIR 1 mentorship sessions','Case competition team formation support'],
 '[{"module":"Placements Bootcamp (Full)","lessons":["See Bootcamp curriculum"]},{"module":"Case Competition Track","lessons":["Case framework mastery","PPT structuring","Presentation delivery","Live competition simulation"]}]'::jsonb,
 ARRAY['m1','m2','m4'],ARRAY['CV','Case Comps','Bundle','AIR 1'],
 ARRAY['Students targeting both placements and competitions','Aspirants for consulting roles'],
 '[{"label":"Type","options":["Mini","Master (includes domain prep)"]}]'::jsonb, 2),

('c3','placements-bootcamp-premium','Placements Bootcamp — 2 Domain + Live Project','Bootcamp Premium','career','limited',
 'The ultimate placement bundle: Bootcamp + 2 domains + a live consulting project for your portfolio.',
 'For the student who wants every advantage.',
 '3 Months',5,6,24,11499,11999,'/thumbnails/bootcamp-premium.png',false,true,
 ARRAY['Portfolio with 2 live consulting projects','Placement-ready across 2 specialisations','Full bootcamp + case competition coverage','Priority recruiter introductions'],
 '[{"module":"Placements Bootcamp (Full)","lessons":["See Bootcamp curriculum"]},{"module":"Live Projects — 2 Domains","lessons":["Domain 1 project (4 weeks)","Domain 2 project (4 weeks)","16 live sessions","CV-ready deliverables"]}]'::jsonb,
 ARRAY['m1','m2','m3','m4'],ARRAY['Bundle','Live Project','Premium','Portfolio'],
 ARRAY['Final year students wanting maximum competitive advantage','Students targeting top-tier consulting or FMCG'],
 '[{"label":"Type","options":["Mini","Master (includes domain prep)"]}]'::jsonb, 3),

('c4','live-project-1-domain','Live Project — 1 Domain','Live Project 1D','consulting','new',
 'Work on a real consulting project with Prodmark Consultants. Choose from Consulting, Marketing, Finance, Operations, or HR.',
 'Gain hands-on experience working on an actual client project through Prodmark Consultants Pvt. Ltd.',
 '1–2 Months',1,2,8,4000,4500,'/thumbnails/live-project-1d.png',false,true,
 ARRAY['Real client deliverable for your portfolio','Domain expertise certificate from Prodmark','8 live mentorship sessions','10 CV points from real work'],
 '[{"module":"Onboarding","lessons":["Domain selection","Project briefing","Team assignment"]},{"module":"Live Project Execution","lessons":["Client research","Analysis & insights","Deliverable creation","Presentation review"]}]'::jsonb,
 ARRAY['m2','m3'],ARRAY['Live Project','Consulting','Portfolio','Certificate'],
 ARRAY['Students wanting real work experience','Aspirants needing CV-worthy projects','Anyone targeting consulting/analytics roles'],
 '[{"label":"Domain","options":["Consulting","HR","Finance","Marketing","Operations","Prodman"]},{"label":"Duration","options":["1 Month","2 Months"]}]'::jsonb, 4),

('c5','live-project-2-domains','Live Project — 2 Domains','Live Project 2D','consulting','popular',
 'Choose any 2 domains and work on real projects across both. Maximum portfolio impact in 2 months.',
 'Double your portfolio impact.',
 '2 Months',2,3,16,7500,7999,'/thumbnails/live-project-2d.png',true,false,
 ARRAY['2 real client deliverables','Experience across 2 industries/functions','16 live sessions with mentors','20+ CV points'],
 '[{"module":"Domain 1 Project","lessons":["Briefing","Research","Analysis","Delivery"]},{"module":"Domain 2 Project","lessons":["Briefing","Research","Analysis","Delivery"]}]'::jsonb,
 ARRAY['m2','m3','m4'],ARRAY['Live Project','Portfolio','2 Domains','Consulting'],
 ARRAY['Students targeting versatile roles','Aspirants building multi-domain portfolios'],
 '[{"label":"Duration","options":["1 Month","2 Months"]},{"label":"Domain Combination","options":["Consulting & Prodman","Consulting & Finance","Consulting & Marketing","Consulting & Operations","Consulting & HR","Finance & Marketing","Finance & Operations","Finance & HR","Finance & Prodman","Marketing & Operations","Marketing & Prodman","Marketing & HR","Prodman & Operations","Prodman & HR","HR & Operations"]}]'::jsonb, 5),

('c6','case-competition-bootcamp','Case Competition Bootcamp','Case Bootcamp','competition','popular',
 'Access 30+ winning case competition PPTs, AIR 1 mentorship, and live case-cracking sessions to dominate competition circuit.',
 'Designed with insights from national case competition winners.',
 '1 Month',2,2,10,8499,8999,'/thumbnails/case-bootcamp.png',true,true,
 ARRAY['30+ winning case PPT templates','AIR 1 mentorship sessions','Case-cracking framework mastery','Live competition simulation'],
 '[{"module":"Frameworks & Approach","lessons":["Issue tree thinking","MECE principles","Hypothesis-driven analysis","Data storytelling"]},{"module":"PPT Mastery","lessons":["Slide architecture","Visual storytelling","30 winning PPT decks","Design principles"]},{"module":"Presentation & Delivery","lessons":["Judge Q&A prep","Team coordination","Live simulation","AIR 1 review session"]}]'::jsonb,
 ARRAY['m1','m4'],ARRAY['Case Comps','AIR 1','PPT','Competition'],
 ARRAY['Students targeting national case competitions','Aspirants building consulting case skills'],
 NULL, 6),

('c7','case-competition-air1-mentorship','Dominating Case Competitions — AIR 1 Mentorship','AIR 1 Mentorship','competition',NULL,
 'Intensive 1:1 and group mentorship with AIR 1 ranked case competition veterans. Limited seats per cohort.',
 'The most exclusive offering on MBA Partner.',
 '3 Weeks',1,2,5,3499,3999,'/thumbnails/air1-mentorship.png',false,false,
 ARRAY['Direct 1:1 session with AIR 1 mentor','Custom feedback on your case approach','Competition-specific strategy','30 curated winning PPT decks'],
 '[{"module":"Personal Strategy Session","lessons":["Profile assessment","Competition selection","Team strategy"]},{"module":"Execution Mentorship","lessons":["Live case review","PPT feedback","Delivery coaching","Final mock presentation"]}]'::jsonb,
 ARRAY['m4'],ARRAY['AIR 1','Case Comps','1:1 Mentorship','Premium'],
 ARRAY['Serious competition aspirants','Students targeting national-level case competitions'],
 NULL, 7),

('c8','advanced-excel-certification','Advanced Excel Certification','Excel Cert','analytics',NULL,
 'Industry-level Excel skills for MBA students. Pivot tables, VLOOKUP, financial modelling, and real business datasets.',
 'Built for MBA students who need Excel as a superpower.',
 '3 Weeks',2,1,6,1199,1499,'/thumbnails/advanced-excel.png',false,false,
 ARRAY['Industry-recognised certification','Real business dataset projects','Financial modelling skills','Dashboards and reporting automation'],
 '[{"module":"Excel Foundations & Power Functions","lessons":["VLOOKUP/XLOOKUP","INDEX-MATCH","IF/nested logic","Named ranges"]},{"module":"Data Analysis & Pivot Tables","lessons":["Pivot tables mastery","Power Query intro","Data cleaning","Charts & visuals"]},{"module":"Financial Modelling","lessons":["P&L model","Cash flow projections","Sensitivity analysis","Dashboard creation"]}]'::jsonb,
 ARRAY['m3'],ARRAY['Excel','Analytics','Certification','Finance'],
 ARRAY['MBA students needing analytics skills','Finance/consulting aspirants','Students targeting data-heavy roles'],
 NULL, 8),

('c9','power-bi-certification','Power BI Certification','Power BI Cert','analytics','new',
 'Build real-time dynamic dashboards and master Power BI for career-focused analytics. Industry expert instructors.',
 'Power BI is now a standard requirement across consulting, FMCG, and tech roles.',
 '3 Weeks',2,1,6,1499,1499,'/thumbnails/power-bi.png',false,false,
 ARRAY['Power BI certification','3 dashboard projects for portfolio','DAX formula mastery','Real-time data connection skills'],
 '[{"module":"Power BI Fundamentals","lessons":["Interface & data import","Data modelling","Relationships","Basic visuals"]},{"module":"DAX & Advanced Analytics","lessons":["DAX foundations","Calculated columns","Time intelligence","KPI cards"]},{"module":"Dashboard Design & Publishing","lessons":["Design principles","Drill-through reports","Publishing to Power BI Service","Sharing & collaboration"]}]'::jsonb,
 ARRAY['m3'],ARRAY['Power BI','Analytics','Dashboard','Certification'],
 ARRAY['MBA students targeting analytics/consulting','Students needing data visualisation skills'],
 NULL, 9),

('c10','all-in-one-combo','All-In-One Combo','All-In-One','bundle','popular',
 'The complete MBA Partner experience: Placements Bootcamp + 2 Month Live Project + Case Competition. Everything in one bundle.',
 'Built for students who are serious about dominating every aspect of MBA career.',
 '3.5 Months',5,6,35,13999,14500,'/thumbnails/all-in-one.png',true,true,
 ARRAY['Complete placement preparation (CV, PI, GD)','2 live consulting projects for portfolio','Case competition mastery with AIR 1 mentor','Access to entire MBA Partner community','Priority placement cell introductions'],
 '[{"module":"Placements Bootcamp (Full)","lessons":["See Bootcamp curriculum"]},{"module":"Live Projects — 2 Domains","lessons":["See Live Project 2D curriculum"]},{"module":"Case Competition Track","lessons":["See Case Bootcamp curriculum"]}]'::jsonb,
 ARRAY['m1','m2','m3','m4'],ARRAY['Bundle','All-In-One','Premium','Flagship'],
 ARRAY['Students wanting maximum advantage','Anyone serious about top-tier MBA placements'],
 NULL, 10)

ON CONFLICT (id) DO UPDATE SET
  title           = EXCLUDED.title,
  short_title     = EXCLUDED.short_title,
  category        = EXCLUDED.category,
  badge           = EXCLUDED.badge,
  description     = EXCLUDED.description,
  long_description = EXCLUDED.long_description,
  duration        = EXCLUDED.duration,
  project_count   = EXCLUDED.project_count,
  mentor_count    = EXCLUDED.mentor_count,
  session_count   = EXCLUDED.session_count,
  price           = EXCLUDED.price,
  original_price  = EXCLUDED.original_price,
  thumbnail       = EXCLUDED.thumbnail,
  is_popular      = EXCLUDED.is_popular,
  is_featured     = EXCLUDED.is_featured,
  outcomes        = EXCLUDED.outcomes,
  curriculum      = EXCLUDED.curriculum,
  mentor_ids      = EXCLUDED.mentor_ids,
  tags            = EXCLUDED.tags,
  target_audience = EXCLUDED.target_audience,
  variants        = EXCLUDED.variants,
  sort_order      = EXCLUDED.sort_order,
  updated_at      = NOW();

-- ── Seed: Mentors ──────────────────────────────────────────

INSERT INTO public.mentors (id, name, photo, alma_mater, job_title, company, linkedin, bio, course_ids)
VALUES
  ('m1','Arjun Sharma','/mentors/arjun.jpg','IIM Calcutta','Associate Consultant','McKinsey & Company','https://linkedin.com',
   'Placed at McKinsey from IIM Calcutta. Led 50+ placement prep sessions and mentored students who have cracked BCG, Bain, and top FMCG roles.',
   ARRAY['c1','c2','c3','c10']),
  ('m2','Priya Nair','/mentors/priya.jpg','IIM Ahmedabad','Brand Manager','Hindustan Unilever','https://linkedin.com',
   'HUL Brand Manager from IIM-A. Leads live project mentorship across FMCG and marketing domains, with a track record of 100+ students placed.',
   ARRAY['c1','c4','c5','c10']),
  ('m3','Rahul Mehta','/mentors/rahul.jpg','IIM Bangalore','VP — Analytics','Accenture','https://linkedin.com',
   'Analytics and data specialist from IIM-B. Designed the Excel and Power BI certification curricula.',
   ARRAY['c1','c4','c5','c8','c9','c10']),
  ('m4','Sneha Gupta','/mentors/sneha.jpg','IIM Lucknow','Strategy Analyst','BCG','https://linkedin.com',
   'AIR 1 at 3 national case competitions. Now mentors the next generation of case competition champions. Placed at BCG from IIM Lucknow.',
   ARRAY['c2','c3','c6','c7','c10'])
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name, alma_mater = EXCLUDED.alma_mater,
  job_title = EXCLUDED.job_title, company = EXCLUDED.company,
  bio = EXCLUDED.bio, course_ids = EXCLUDED.course_ids;

-- ── Seed: Testimonials ─────────────────────────────────────

INSERT INTO public.testimonials (id, student_name, college, photo, quote, linkedin, program_enrolled, outcome)
VALUES
  ('t1','Vikram Anand','MDI Gurgaon','/students/vikram.jpg',
   'MBA Partner''s Placements Bootcamp was the single best investment I made during my MBA. Cracked Accenture Strategy in my first PI attempt.',
   'https://linkedin.com','Placements Bootcamp','Placed at Accenture Strategy'),
  ('t2','Kavya Reddy','XLRI Jamshedpur','/students/kavya.jpg',
   'The live project gave me real deliverables to talk about in every interview. It''s not just a certificate — it''s actual work experience.',
   'https://linkedin.com','Live Project — 2 Domains','Placed at Asian Paints Marketing'),
  ('t3','Rohan Desai','SIBM Pune','/students/rohan.jpg',
   'Won my first national case competition after just 3 weeks in the Case Bootcamp. Sneha ma''am''s mentorship was absolutely game-changing.',
   'https://linkedin.com','Case Competition Bootcamp','AIR 2, Hult Prize Regional'),
  ('t4','Ananya Krishnan','ISB Hyderabad','/students/ananya.jpg',
   'The All-In-One Combo is exactly that — all-in-one. I walked into placement season with a polished CV, 2 live projects, and zero nerves.',
   'https://linkedin.com','All-In-One Combo','Placed at Deloitte Consulting'),
  ('t5','Aryan Kapoor','SPJIMR Mumbai','/students/aryan.jpg',
   'Power BI course was exactly what I needed. 2 weeks in and I was building dashboards that my interviewers were genuinely impressed by.',
   'https://linkedin.com','Power BI Certification','Placed at EY Analytics'),
  ('t6','Pooja Singh','IIM Kozhikode','/students/pooja.jpg',
   'As an IIM student, I thought I didn''t need extra prep. I was wrong. The mock PI sessions exposed gaps I didn''t even know I had.',
   'https://linkedin.com','Placements Bootcamp','Placed at Marico Brand Management')
ON CONFLICT (id) DO NOTHING;

-- ── Seed: FAQs ─────────────────────────────────────────────

INSERT INTO public.faqs (id, question, answer, scope, sort_order)
VALUES
  ('f1','Do I need prior MBA or work experience to join?',
   'No prior experience required. Our programs are designed specifically for MBA students and fresh graduates.',
   'global',1),
  ('f2','Are sessions live or recorded?',
   'All group sessions are live (via Google Meet / Zoom) with recordings available for 30 days after each session.',
   'global',2),
  ('f3','What placement support is provided?',
   'We provide CV reviews, mock PI sessions, GD simulations, and introductions to our network of 200+ recruiters.',
   'global',3),
  ('f4','Can I pay in installments?',
   'Yes. For programs above ₹5,000 we offer a 2-installment payment option. No additional fee or interest charged.',
   'global',4),
  ('f5','Is there a refund policy?',
   'We offer a 7-day no-questions-asked refund if you''ve attended fewer than 2 sessions.',
   'global',5),
  ('f6','How are live projects structured?',
   'Live projects run for 4–8 weeks. You''ll be assigned to a real client project through Prodmark Consultants.',
   'global',6),
  ('f7','What is the batch size?',
   'Group sessions typically have 20–30 students. The AIR 1 Mentorship program is capped at 15 students per cohort.',
   'global',7),
  ('f8','Will I receive a certificate?',
   'Yes. All programs include a completion certificate. Live Project participants also receive a certificate from Prodmark Consultants Pvt. Ltd.',
   'global',8)
ON CONFLICT (id) DO NOTHING;

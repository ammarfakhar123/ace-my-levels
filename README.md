# AceMyLevels

**AceMyLevels** is a full-stack O Level & IGCSE educational platform built with **HTML5, CSS3, JavaScript (ES6+), React.js, Next.js (App Router, JSX), and Supabase**, designed for zero-config deployment on **Vercel**.

---

## Key Features

- **Brand & Theme (`app/globals.css`)**: Custom CSS3 variables, light & dark modes, and responsive layouts inspired by the AceMyLevels logo (`#111F4D` Navy, `#6D28D9` Electric Violet, `#F59E0B` Golden Yellow). No Tailwind or Bootstrap.
- **Structured Educational Hierarchy**: `Qualification → Subject → Chapter → Topic → Subtopic → Content Blocks`, pre-populated from 18 authentic IGCSE/O Level Physics lecture PDFs (Topics 1–19 by Zain Ul Qamar).
- **Rich Notes Rendering (`components/notes/NoteRenderer.jsx`)**: Semantic HTML blocks for headings, definitions, KaTeX equations, tables, worked examples, practical investigations, exam tips, and common exam mistakes — each preserving original wording and source PDF page references.
- **Guest-Accessible & SEO-Ready**: Published notes, formula sheets (`/formulas`), and past papers (`/past-papers`) are server-rendered and crawlable without login. Includes dynamic metadata, canonical URLs, JSON-LD structured data, `sitemap.xml`, `robots.txt`, and Google Search Console verification.
- **PostgreSQL Full-Text Search (`/search`)**: Ranked search across subjects, chapters, topics, notes, formulas, numericals, and practice questions via `search_platform` RPC.
- **Student Portal (`/dashboard`)**: Bookmarks, topic completion tracking, personal revision notes, interactive flashcards, and persistent quiz attempts.
- **Admin & Editor Portal (`/admin`)**: Role-based access control (`super_admin`, `admin`, `content_editor`, `student`, `guest`), Tiptap rich-text editor, content revisions, and a resumable bounded PDF upload & extraction workflow (`/admin/pdf-import`) using direct-to-Supabase Storage, PDF.js preview, and `unpdf`.

---

## Project Structure

```text
acemylevels/
├── app/
│   ├── (auth)/          # /login, /register, /reset-password
│   ├── admin/           # /admin, /admin/login, /admin/notes, /admin/pdf-import
│   ├── api/             # Route handlers (quizzes, student actions, admin notes, pdf-extract)
│   ├── auth/callback/   # Supabase OAuth & email verification callback
│   ├── dashboard/       # Student dashboard
│   ├── formulas/        # Physics formula sheet
│   ├── o-level/         # /o-level, /o-level/[subjectSlug], /o-level/[subjectSlug]/[topicSlug]
│   ├── past-papers/     # Past papers & mark schemes
│   ├── search/          # PostgreSQL full-text search
│   ├── subjects/        # Subjects directory
│   ├── globals.css
│   ├── layout.jsx
│   ├── not-found.jsx
│   ├── page.jsx
│   ├── robots.js
│   └── sitemap.js
├── components/          # Layout, notes, quizzes, student, admin, SEO components
├── lib/                 # Supabase clients, auth guards, DB queries, PDF extractor, search, SEO
├── public/logo/         # AceMyLevels logo & app icon
├── scripts/
│   ├── import-notes/    # 18-PDF structured Physics data + Supabase import script
│   └── seed-database/   # Initial Super Admin creation script
└── supabase/
    ├── migrations/      # 0001_initial_schema.sql .. 0004_search_rpc.sql
    └── seed.sql         # Roles, qualifications, boards, default settings
```

---

## Step-by-Step Setup & Deployment Guide

### 1. Install Dependencies
```bash
cd acemylevels
npm install
```

### 2. Create a Supabase Project
Create a new project at [supabase.com](https://supabase.com) and copy your **Project URL**, **Anon/Publishable Key**, and **Service Role/Secret Key** from **Project Settings → API**.

### 3. Configure Environment Variables
Copy `.env.example` to `.env.local` and fill in your credentials:
```bash
cp .env.example .env.local
```
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server-only; never expose to the browser)
- `NEXT_PUBLIC_SITE_URL` (e.g. `https://acemylevels.com`)
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` (optional Google Search Console token)

### 4. Run Database Migrations & Seed Data
In the **Supabase SQL Editor** (or via Supabase CLI `supabase db push`), execute in order:
1. `supabase/migrations/0001_initial_schema.sql`
2. `supabase/migrations/0002_rls_policies.sql`
3. `supabase/migrations/0003_storage_buckets.sql`
4. `supabase/migrations/0004_search_rpc.sql`
5. `supabase/seed.sql`

### 5. Storage Buckets & RLS Policies
Running `0003_storage_buckets.sql` automatically creates all 7 storage buckets (`brand-assets`, `lecture-pdfs` [private], `diagrams`, `note-images`, `educational-resources`, `downloadable-notes`, `user-avatars`) and applies their RLS policies.

### 6. Create the Initial Administrator Securely
Set `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` in `.env.local`, then run:
```bash
node --env-file=.env.local scripts/seed-database/create-admin.mjs
```

### 7. Import the Provided Physics Lecture Notes
Run the idempotent import script to populate all 5 Chapters and 18 Topics from the lecture PDFs:
```bash
node --env-file=.env.local scripts/import-notes/import-physics-notes.mjs
```

### 8. Run Locally & Test Production Build
```bash
npm run dev
npm run build
npm run start
```

### 9. Deploy to Vercel & Connect `acemylevels.com`
1. Push the `acemylevels/` directory to GitHub.
2. Import the repository in **Vercel** (set Root Directory to `acemylevels` if deploying from a monorepo).
3. Add all environment variables from `.env.example` in **Vercel → Project Settings → Environment Variables**.
4. In **Supabase → Authentication → URL Configuration**, add `https://acemylevels.com/**` and `https://acemylevels.com/auth/callback` to Redirect URLs.
5. Deploy on Vercel, then add `acemylevels.com` under **Vercel → Domains** and update your DNS records (Vercel provisions HTTPS automatically).
6. In **Google Search Console**, verify ownership using the `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` meta tag and submit `https://acemylevels.com/sitemap.xml`.

---

## Limitations & External Infrastructure Notes

1. **Scanned/Image-Only PDFs (OCR)**: `unpdf` extracts embedded text cleanly within Vercel serverless limits. Scanned image-only PDFs or complex vector diagrams without text layers require either manual review in `/admin/pdf-import` or an external OCR service (e.g. Google Cloud Vision / AWS Textract), which is not enabled by default to remain 100% free-tier compatible.
2. **Diagram Image Extraction**: Automatic cropping of embedded figures from PDFs is not performed inside Vercel serverless functions; administrators can upload cropped diagrams to the `diagrams` Supabase bucket and attach them to content blocks.
3. **Free-Tier Limits**: Supabase Free Tier includes 500 MB database storage and 1 GB file storage; Vercel Hobby Tier includes 10-second serverless function timeouts (handled via bounded 8-page PDF extraction batches).

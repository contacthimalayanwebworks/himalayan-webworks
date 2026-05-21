# Himalayan Webworks

A complete Next.js 14 website with Supabase backend for Himalayan Webworks - a web development agency serving Jammu & Kashmir.

## Features

- **Landing Page**: Professional hero, services, testimonials, stats
- **Contact Form**: Saves leads to Supabase database
- **Admin Dashboard**: `/admin` - View and manage all client inquiries
- **Mobile Responsive**: Works perfectly on all devices
- **SEO Optimized**: Meta tags, structured content

## Tech Stack

- **Frontend**: Next.js 14 (App Router) + React + TypeScript + Tailwind CSS
- **Backend/Database**: Supabase (PostgreSQL)
- **Icons**: Lucide React
- **Hosting**: Static export (works on Vercel, Netlify, GitHub Pages, or any static host)

## Quick Start

### 1. Setup Supabase (Database)

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project (choose region closest to you - Mumbai for India)
3. Go to **Table Editor** → **New Table**
4. Create table named `leads` with these columns:
   - `id` (int8, primary key, auto-increment)
   - `name` (text, not null)
   - `email` (text, not null)
   - `phone` (text, not null)
   - `business_type` (text)
   - `budget` (text)
   - `message` (text)
   - `status` (text, default: 'new')
   - `created_at` (timestamptz, default: now())

5. Go to **Project Settings** → **API** and copy:
   - `Project URL`
   - `anon public` API key

6. **IMPORTANT - Set RLS Policies** (Row Level Security):
   Go to **Authentication** → **Policies** → **leads** table:
   - Click **New Policy**
   - Name: `Enable insert for all`
   - Allowed operation: `INSERT`
   - Target roles: `anon`, `authenticated`
   - USING expression: `true`
   - WITH CHECK expression: `true`

   - Create another policy:
   - Name: `Enable select for all`
   - Allowed operation: `SELECT`
   - Target roles: `anon`, `authenticated`
   - USING expression: `true`

### 2. Setup Environment Variables

Create `.env.local` file in project root:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

Admin dashboard: [http://localhost:3000/admin](http://localhost:3000/admin)
Default password: `himalayan2026` (change in `app/admin/page.tsx`)

### 5. Build for Production

```bash
npm run build
```

This creates a `dist` folder with static files.

## Deployment Options

### Option A: Vercel (Easiest)

**NOTE**: Vercel's Hobby (free) plan has a commercial use restriction as of 2026. For a real business, consider their Pro plan or alternatives below.

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) → Import Project
3. Select your repo
4. Add environment variables (Supabase URL and key)
5. Deploy!

### Option B: Netlify (Free, allows commercial use)

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com) → **Add new site** → **Import an existing project**
3. Select your GitHub repo
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Add environment variables in **Site settings** → **Environment variables**
6. Deploy!

### Option C: GitHub Pages (100% Free)

1. Push code to GitHub
2. Go to repo **Settings** → **Pages**
3. Source: GitHub Actions
4. Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run build
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

### Option D: Supabase Hosting (Recommended for this stack)

Since you're already using Supabase for database, you can also host the frontend there:
1. In Supabase dashboard, go to **Hosting**
2. Connect your GitHub repo
3. Deploy directly from Supabase

## Customization Checklist

Before going live, update these:

- [ ] Phone number in contact section (search `7006XXXXXX`)
- [ ] Email address (search `hello@himalayanwebworks.com`)
- [ ] Admin password in `app/admin/page.tsx`
- [ ] Testimonials (replace with real ones)
- [ ] Stats numbers (update to real figures)
- [ ] Services pricing (adjust as needed)
- [ ] Business type options in form (add/remove as needed)
- [ ] Google Business Profile link
- [ ] Social media links in footer

## Admin Dashboard

Access at `/admin`
- View all contact form submissions
- Filter by status (New, Contacted, Qualified, Closed)
- Search leads by name/email/business
- Update lead status
- Stats overview

## Support

For issues or questions, contact the developer or check Next.js/Supabase documentation.

# RevivalStep Web

Landing page and early-pilot waitlist / newsletter capture for **RevivalStep**, built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, and Supabase.

## Tech Stack

- **Framework:** Next.js `16.5.3` (App Router)
- **UI:** React `19.3.1`, Tailwind CSS `4.3.3`
- **Backend / Storage:** Supabase (`@supabase/supabase-js`) via `POST /api/newsletter`

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment variables:**

   Copy `.env.example` to `.env.local` and add your Supabase project URL and publishable key (from **Supabase Dashboard → Project Settings → API**):

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key_here
   ```

3. **Set up the Supabase table & RLS policy:**

   Run the following SQL in **Supabase Dashboard → SQL Editor** so public users can only insert valid newsletter/waitlist emails and cannot read, update, or delete existing rows:

   ```sql
   create table if not exists public.newsletter_subscribers (
     id uuid primary key default gen_random_uuid(),
     email text not null unique,
     source text not null default 'footer' check (source in ('footer', 'hero', 'cta')),
     created_at timestamptz not null default now()
   );

   alter table public.newsletter_subscribers enable row level security;

   revoke all on table public.newsletter_subscribers from anon, authenticated;
   grant insert on table public.newsletter_subscribers to anon;

   create policy "Allow public newsletter signup"
     on public.newsletter_subscribers
     for insert
     to anon
     with check (
       char_length(email) <= 254
       and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
       and source in ('footer', 'hero', 'cta')
     );
   ```

4. **Run the development server:**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Newsletter & Waitlist Flow

- `components/NewsletterForm.tsx` powers the email capture forms across `HeroSection`, `CtaSection`, and `FooterSection`, displaying a top-centered toast for `"Subscribed"`, `"Already submitted"` (duplicate email), and validation/network errors.
- `app/api/newsletter/route.ts` validates and normalizes incoming emails, inserts into `public.newsletter_subscribers` with the form `source` (`hero`, `cta`, or `footer`), and handles Postgres unique-constraint conflicts (`23505`).

## Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Build the production bundle
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint

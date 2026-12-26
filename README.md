<div align="center">
  <img src="./public/images/logo/logo.png" alt="RevivalStep Logo" width="84" />
  <h1>RevivalStep</h1>
  <p>
    <strong>Walk Every Street With Purpose in Prayer</strong>
  </p>
  <p>
    A privacy-first prayer walk companion connecting believers, local churches, and prayer networks worldwide.
  </p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-16.5.3-000000?style=flat-square&logo=next.js" alt="Next.js 16.5.3" />
    <img src="https://img.shields.io/badge/React-19.3.1-0015FF?style=flat-square&logo=react" alt="React 19" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-0004FF?style=flat-square&logo=tailwindcss" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/TypeScript-5-111116?style=flat-square&logo=typescript" alt="TypeScript" />
  </p>
</div>

<br />

<div align="center">
  <img src="./public/images/herobg.png" alt="RevivalStep Mobile App Presentation" width="760" />
</div>

---

## App Presentation

| Private Coverage Map | Daily Bible Verses | Church & City Groups | Events & Invites |
| :---: | :---: | :---: | :---: |
| <img src="./public/images/features/map.png" alt="Private Prayer Coverage Map" width="180" /> | <img src="./public/images/features/qoute.png" alt="Daily Bible Verses & Topics" width="180" /> | <img src="./public/images/features/leaderboard.png" alt="Church & City Participation" width="180" /> | <img src="./public/images/features/share.png" alt="Church Events & Invites" width="180" /> |

---

## Core Features

- **Personal Prayer Walks & Private Coverage Map** — Log walking or driving prayer sessions and view your personal street coverage while keeping exact routes and personal prayer notes 100% private.
- **Bible Verses & Daily Prayer Topics** — Step out encouraged with daily Scripture and focused prayer prompts for your neighborhood and city.
- **Church, City & Country Prayer Groups** — Organise prayer groups by local church, city, or country to walk in unity.
- **Church Walk Events & Invites** — Tools for pastors and churches to create prayer-walk events and invite members, youth groups, and families.
- **Combined Public Totals (No Route Leaks)** — Public pages display combined walks, distance, and participation totals without exposing individual user routes.
- **Moderated Prayer Requests & Answered Prayer Testimonies** — Share prayer requests with thoughtful review and privacy controls, and celebrate testimonies of answered prayer.
- **Global Rollout & Multi-Language Roadmap** — Starting with an English pilot for local churches, expanding across the UK, Europe, America, India, and beyond.

---

## Pages & Routes

| Route | Description |
| :--- | :--- |
| `/` | Landing page with hero waitlist capture, promo film, feature showcase, 4s screen marquee, onboarding wave, stats matrix, testimonials, FAQ, and CTA. |
| `/features` | Detailed feature breakdown, Bento Grid with real app screenshots, and comparison table vs. fitness & prayer apps. |
| `/contact` | Contact page for church pilots, partnerships, and support alongside the FAQ accordion. |
| `/admin` | Admin dashboard with custom dark dropdowns, custom date pickers, events management, users, support docs, and settings. |
| `/login` | Authentication entry page. |
| `/privacy`, `/terms`, `/return-policy` | Legal and privacy policy pages. |

---

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production bundle with Turbopack |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint across the repository |

---

## Tech Stack

- **Framework**: Next.js `16.5.3` (App Router, Turbopack)
- **UI & Styling**: React `19.3.1`, Tailwind CSS `4.3.3`, Inter typography, pure `#000000` + `#0004FF` / `#0015FF` theme
- **Icons & Backend**: `lucide-react`, `@supabase/supabase-js`

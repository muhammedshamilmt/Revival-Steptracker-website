# Admin Panel Requirements: Step Tracker App

## 1. Overview
A web-based admin panel for **RevivalStep** (the prayer-walk & step tracker mobile app). In production, the panel and mobile app share the same Supabase backend and Postgres database so changes made in the panel reflect in the app.

> **Current Implementation Status (Frontend Demo):** A themed, frontend-only admin console using hardcoded demo data is live under `/admin` for the 8 priority modules: **Overview**, **Subscribers**, **Attendance**, **Support**, **Settings**, **Database**, **Connections**, and **MCP**. Server-side auth, live Supabase queries, and remaining modules (Analytics, Users, Events, Leaderboard, Notifications) are planned for backend integration.

## 2. Existing Mobile App Features
- Step tracking
- User profiles
- Personal dashboard
- Events list and event detail page
- Event registration
- Leaderboard
- Previous walk history
- User notes on previous walks

## 3. User Roles
| Role | Access |
|---|---|
| Super Admin | Everything, including admin accounts, database, connections and MCP |
| Event Manager | Events, registrations, attendance, leaderboard, notifications |
| Support Staff | Support tickets, read-only basic user details |

## 4. Modules

### 4.1 Authentication
- Secure admin login, logout and password reset
- Two-factor authentication for Super Admin
- Role-based access, enforced on the server

### 4.2 Overview
- Total users, new users, active users today
- Total steps (today, week, month)
- Upcoming events and recent registrations
- Active subscribers and open support tickets

### 4.3 Analytics
- Daily, weekly and monthly step trends
- User growth and retention
- Event registrations compared with attendance
- Subscription and revenue trends
- Date range filter and CSV export

### 4.4 Users
- User list with search, filters and pagination
- User detail page: profile, personal dashboard data, walk history, registered events, subscription status
- Edit, suspend, reactivate and delete users
- Walk notes are private and not visible to admins by default

### 4.5 Subscribers
- Create and manage subscription plans
- Subscriber list with status (active, expired, cancelled)
- Payment history, start date and renewal date

### 4.6 Events
- Create, edit, publish, cancel and delete events
- Event details: title, description, banner image, date, time, location, capacity, registration deadline
- Registration list per event with approve, reject and export

### 4.7 Attendance
- QR code or manual check-in for registered users
- Attended and absent lists per event
- Attendance history per user and CSV export

### 4.8 Leaderboard
- Daily, weekly, monthly and per-event rankings
- Flag unusual step counts and manual entries
- Remove or restore entries, with a recorded reason

### 4.9 Notifications
- Send push notifications to all users, event participants or selected users
- Schedule notifications and view sending history

### 4.10 Support
- Ticket list with status (open, in progress, closed)
- Reply to users and assign tickets to staff

### 4.11 Settings
- App settings (daily step goal, leaderboard rules)
- Admin account and role management
- Audit log of all admin actions

### 4.12 Database
- Database health, storage usage and record counts
- Backup status and restore history
- No direct editing of raw records

### 4.13 Connections
- Status of third-party integrations (payments, push notifications, health/step data sources)
- API key management with secrets masked

### 4.14 MCP
- MCP server giving AI assistants access to admin data
- Read-only in the first version
- Token-based access, permission control and request logs
- No access to private walk notes

## 5. Non-Functional Requirements
- Responsive on desktop and tablet
- HTTPS only, input validation and rate limiting
- User consent and restricted access for health and location data
- Server-side pagination for large lists
- Clear loading, empty and error states

## 6. Development Phases
1. **Frontend UI Prototype (Implemented — Demo Data):** `AdminShell` layout + **Overview** (`/admin`), **Subscribers** (`/admin/subscribers`), **Attendance** (`/admin/attendance`), **Support** (`/admin/support`), **Settings** (`/admin/settings`), **Database** (`/admin/database`), **Connections** (`/admin/connections`), and **MCP** (`/admin/mcp`).
2. **Core Backend & Auth:** Server-side admin authentication, role-based access enforcement, and live Supabase queries for Overview, Subscribers, Events, Users, and Attendance.
3. **Extended Modules & Hardening:** Analytics, Leaderboard moderation, Push Notifications, Audit Log persistence, and read-only MCP server endpoints.

Basic role-based access and action logging start in Phase 2.

## 7. Technical Context
- **Web Stack:** Next.js `16.5.3` (App Router), React `19.3.1`, TypeScript, Tailwind CSS v4, `lucide-react`, and `@supabase/supabase-js`.
- **Theme:** RevivalStep dark canvas (`#000000`, `#08080b`, `#101013`), primary blue (`#0015ff` / `#0004ff`), and `Inter` typography.
- **Database:** Supabase Postgres with Row-Level Security (RLS) enabled; private walk notes (`private.walk_notes_private`) and exact GPS routes remain excluded from admin & MCP access.

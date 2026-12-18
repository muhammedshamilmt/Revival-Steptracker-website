export default function Home() {
  const kpis = [
    {
      label: "Total Spend",
      value: "$302M",
      sub: "Current net income",
      accent: "bg-primary/15 text-accent-cyan border-primary/30",
      sparkline: true,
    },
    {
      label: "Total Vendors",
      value: "10",
      sub: "Active vendors",
      accent: "bg-accent-indigo/15 text-indigo-400 border-accent-indigo/30",
    },
    {
      label: "Avg. Rating",
      value: "4.5/5",
      sub: "Across all vendors",
      accent: "bg-primary/15 text-blue-400 border-primary/30",
    },
    {
      label: "Avg. Growth",
      value: "+5.2%",
      sub: "vs last month",
      accent: "bg-accent-emerald/15 text-accent-emerald border-accent-emerald/30",
      positive: true,
    },
  ];

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-background text-foreground">
      {/* Atmospheric Cobalt Glow */}
      <div
        aria-hidden="true"
        className="hero-atmosphere pointer-events-none absolute inset-x-0 top-0 h-[820px]"
      />

      {/* Floating Glassmorphic Pill Navbar */}
      <header className="relative z-20 mx-auto w-full max-w-6xl px-4 pt-6 sm:px-6">
        <nav
          aria-label="Primary"
          className="glass-pill flex items-center justify-between rounded-full px-5 py-2.5 shadow-lg shadow-black/30"
        >
          <a
            href="#"
            className="font-display text-sm font-semibold tracking-[0.22em] text-white uppercase"
          >
            RevivalStep
          </a>

          <div className="hidden items-center gap-7 text-sm text-muted md:flex">
            <a href="#services" className="transition-colors hover:text-white">
              Services
            </a>
            <a href="#features" className="transition-colors hover:text-white">
              Features
            </a>
            <a href="#solution" className="transition-colors hover:text-white">
              Solution
            </a>
            <a href="#pricing" className="transition-colors hover:text-white">
              Pricing
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="#login"
              className="text-sm font-medium text-muted transition-colors hover:text-white"
            >
              Login
            </a>
            <a
              href="#get-started"
              className="rounded-full bg-primary px-4 py-1.5 text-sm font-medium text-white shadow-md shadow-primary/30 transition-colors hover:bg-primary-hover"
            >
              Get Started
            </a>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center px-4 pt-16 pb-20 sm:px-6 sm:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl md:text-6xl md:leading-[1.1]">
            One Platform to Manage
            <br />
            Your Business Scale
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            Simplify financial operations with secure payments, real-time
            insights, and automated workflows built for modern businesses.
          </p>

          {/* Email Capture Pill */}
          <form
            action="#"
            className="glass-pill mx-auto mt-8 flex w-full max-w-md items-center rounded-full p-1.5 pl-5 shadow-xl shadow-black/40 focus-within:border-primary/60"
          >
            <label htmlFor="work-email" className="sr-only">
              Work email
            </label>
            <input
              id="work-email"
              type="email"
              placeholder="What's your work email?"
              className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-muted-foreground focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 cursor-pointer rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#050814] transition-transform hover:bg-slate-100 active:scale-[0.98] sm:text-sm"
            >
              Get Started for free →
            </button>
          </form>
        </div>

        {/* Dashboard Preview Card */}
        <section
          aria-label="Spending overview dashboard preview"
          className="dashboard-frame mt-14 w-full overflow-hidden rounded-2xl"
        >
          <div className="grid min-h-[420px] grid-cols-1 md:grid-cols-[200px_1fr]">
            {/* Sidebar */}
            <aside className="hidden flex-col border-r border-white/10 bg-[#070c1b]/80 p-4 md:flex">
              <div className="mb-6 flex items-center gap-2.5 px-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-400 to-primary font-display text-sm font-bold text-white shadow-md shadow-primary/30">
                  R
                </div>
                <span className="font-display text-xs font-semibold tracking-[0.18em] text-white uppercase">
                  Revival
                </span>
              </div>

              <nav aria-label="Dashboard navigation" className="space-y-1.5 text-xs">
                <div className="flex items-center gap-2.5 rounded-lg bg-primary px-3 py-2 font-medium text-white shadow-sm shadow-primary/40">
                  <span className="h-2 w-2 rounded-full bg-white" />
                  Dashboard
                </div>
                <div className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-muted transition-colors hover:bg-white/5 hover:text-white">
                  <span className="h-2 w-2 rounded-full bg-slate-600" />
                  Vendors
                </div>
                <div className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-muted transition-colors hover:bg-white/5 hover:text-white">
                  <span className="h-2 w-2 rounded-full bg-slate-600" />
                  Billing
                </div>
              </nav>
            </aside>

            {/* Main Dashboard Content */}
            <div className="flex flex-col p-5 sm:p-6">
              {/* Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-base font-semibold text-white sm:text-lg">
                    Spending Overview
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Track spending, billing, and vendor activity in one place
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="flex items-center rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-muted-foreground">
                    Search
                  </div>
                  <button
                    type="button"
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10"
                  >
                    Import
                  </button>
                  <button
                    type="button"
                    className="rounded-lg bg-primary px-3.5 py-1.5 text-xs font-medium text-white shadow-sm shadow-primary/30 transition-colors hover:bg-primary-hover"
                  >
                    + Add vendor
                  </button>
                </div>
              </div>

              {/* Filter Tabs */}
              <div className="mt-5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 rounded-lg bg-white/[0.03] p-1 text-xs">
                  <span className="rounded-md px-2.5 py-1 text-muted">
                    View all
                  </span>
                  <span className="rounded-md px-2.5 py-1 text-muted">
                    Billing
                  </span>
                  <span className="rounded-md bg-primary/20 px-2.5 py-1 font-medium text-blue-300">
                    Spending
                  </span>
                </div>
                <span className="rounded-lg border border-white/10 px-3 py-1 text-xs text-muted">
                  Filters
                </span>
              </div>

              {/* KPI Grid */}
              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                {kpis.map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-xl border border-white/10 bg-surface-card/90 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted">{kpi.label}</span>
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-md border text-[10px] font-semibold ${kpi.accent}`}
                      >
                        ●
                      </span>
                    </div>
                    <div className="mt-3 flex items-end justify-between gap-2">
                      <div>
                        <p
                          className={`font-display text-2xl font-semibold tracking-tight tabular-nums ${
                            kpi.positive ? "text-accent-emerald" : "text-white"
                          }`}
                        >
                          {kpi.value}
                        </p>
                        <p className="mt-1 text-[11px] text-muted-foreground">
                          {kpi.sub}
                        </p>
                      </div>
                      {kpi.sparkline && (
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 64 24"
                          className="h-6 w-16 text-primary"
                          fill="none"
                        >
                          <path
                            d="M2 18 C12 18, 16 8, 26 12 C36 16, 42 4, 52 8 C56 10, 60 6, 62 4"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        </svg>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Lower Section Headers */}
              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-white/10 pt-4 text-xs font-medium text-slate-300 sm:grid-cols-3">
                <div>Top Products</div>
                <div>Spend breakdown</div>
                <div>Sales by Category</div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

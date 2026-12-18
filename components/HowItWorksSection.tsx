import { TextReveal } from "@/components/TextReveal";

interface StepItem {
  number: string;
  title: string;
  description: string;
  offsetClass: string;
}

const STEPS: StepItem[] = [
  {
    number: "1",
    title: "Join a Church or City Group",
    description:
      "Start with your local church pilot or connect with believers in your city or country.",
    offsetClass: "md:mt-44",
  },
  {
    number: "2",
    title: "Walk & Pray Privately",
    description:
      "Follow daily Bible verses and prayer topics while your exact routes stay private.",
    offsetClass: "md:mt-24",
  },
  {
    number: "3",
    title: "Share Combined Impact",
    description:
      "Celebrate total distance, moderated prayer requests, and testimonies of answered prayer.",
    offsetClass: "md:mt-2",
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative mx-auto w-full max-w-6xl overflow-hidden bg-black px-5 py-24 sm:px-8 sm:py-32"
    >
      {/* Top-Left Header Block */}
      <div className="relative z-10 max-w-lg">
        <TextReveal delay={0}>
          <h2 className="heading-spotlight font-display text-3xl font-medium tracking-[-0.03em] sm:text-4xl md:text-[2.75rem] md:leading-[1.15]">
            Start Walking With
            <br />
            Purpose in Minutes
          </h2>
        </TextReveal>
        <TextReveal delay={100}>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
            Pick a city route, follow daily prayer prompts, and build lasting
            consistency while keeping your rhythm simple.
          </p>
        </TextReveal>
        <div className="mt-7">
          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-full bg-[#0015ff] px-6 py-2.5 text-sm font-medium text-white shadow-[0_0_28px_-4px_rgba(0,21,255,0.7)] transition-colors hover:bg-[#0004ff]"
          >
            <span>Join Waitlist</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>

      {/* Ascending Wave Curve + 3 Stepped Columns */}
      <div className="relative mt-14 md:-mt-16">
        {/* SVG Wave Line (Desktop) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1100 320"
          fill="none"
          className="pointer-events-none hidden w-full md:block"
        >
          <defs>
            <linearGradient
              id="revivalWaveGradient"
              x1="0"
              y1="260"
              x2="1100"
              y2="40"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#0015ff" stopOpacity="0" />
              <stop offset="18%" stopColor="#60a5fa" stopOpacity="0.65" />
              <stop offset="48%" stopColor="#0015ff" stopOpacity="1" />
              <stop offset="82%" stopColor="#60a5fa" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#0015ff" stopOpacity="0" />
            </linearGradient>
          </defs>

          <path
            d="M 40 245 C 120 278, 210 278, 285 218 C 365 154, 415 150, 485 182 C 560 216, 635 190, 740 120 C 855 44, 935 32, 1060 72"
            stroke="url(#revivalWaveGradient)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Node 1 */}
          <circle
            cx="175"
            cy="260"
            r="10"
            fill="#000000"
            stroke="#3b82f6"
            strokeWidth="4"
          />
          {/* Node 2 */}
          <circle
            cx="545"
            cy="192"
            r="10"
            fill="#000000"
            stroke="#0015ff"
            strokeWidth="4"
          />
          {/* Node 3 */}
          <circle
            cx="915"
            cy="46"
            r="10"
            fill="#000000"
            stroke="#60a5fa"
            strokeWidth="4"
          />
        </svg>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 gap-10 md:-mt-56 md:grid-cols-3 md:gap-8">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className={`relative pt-4 ${step.offsetClass}`}
            >
              {/* Fading Large Step Number */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 right-4 select-none bg-gradient-to-b from-blue-400/75 via-[#0015ff]/35 to-transparent bg-clip-text font-display text-[6.5rem] font-semibold leading-none text-transparent sm:text-[7.5rem]"
              >
                {step.number}
              </span>

              <TextReveal delay={80} className="relative z-10 max-w-[260px]">
                <h3 className="font-display text-lg font-medium tracking-tight text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {step.description}
                </p>
              </TextReveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

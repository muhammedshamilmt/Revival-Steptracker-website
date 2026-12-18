import Image from "next/image";
import type { ReactNode } from "react";
import { TextReveal } from "@/components/TextReveal";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  className?: string;
}

function FeatureCard({
  title,
  description,
  icon,
  className = "",
}: FeatureCardProps) {
  return (
    <article
      className={`w-full max-w-[280px] rounded-[22px] bg-[#121214] p-6 ${className}`}
    >
      <div className="inline-flex items-center justify-center text-[#2563eb]">
        {icon}
      </div>
      <TextReveal delay={60}>
        <h3 className="mt-4 font-display text-base font-medium tracking-tight text-white">
          {title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
          {description}
        </p>
      </TextReveal>
    </article>
  );
}

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="mx-auto w-full max-w-6xl overflow-hidden px-5 pt-24 pb-0 sm:px-8 sm:pt-32"
    >
      {/* Section Header */}
      <div className="mx-auto max-w-xl text-center">
        <TextReveal delay={0}>
          <p className="text-xs font-medium tracking-wide text-blue-400">
            Features
          </p>
        </TextReveal>
        <TextReveal delay={100}>
          <h2 className="heading-spotlight mt-3 font-display text-3xl font-medium tracking-[-0.03em] sm:text-4xl md:text-[2.75rem] md:leading-[1.15]">
            Everything you need to
            <br />
            guide your prayer walks
          </h2>
        </TextReveal>
      </div>

      {/* Top Row: 2 Centered Cards above the Phone */}
      <div className="mx-auto mt-14 grid max-w-[600px] grid-cols-1 justify-items-center gap-5 sm:grid-cols-2">
        <FeatureCard
          title="Private coverage maps"
          description="Track personal prayer walks and view your private street coverage without exposing exact routes."
          icon={
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-7 w-7"
              fill="currentColor"
            >
              <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v5.1a4.5 4.5 0 0 0-5.8 6.4H6.5A2.5 2.5 0 0 1 4 15.5v-9Zm3 2a1 1 0 0 0 0 2h5a1 1 0 1 0 0-2H7Zm10.5 4.5a3.5 3.5 0 1 0 2.1 6.3l1.6 1.6a.9.9 0 0 0 1.3-1.3l-1.6-1.6a3.5 3.5 0 0 0-3.4-5Zm0 1.8a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4Z" />
            </svg>
          }
        />

        <FeatureCard
          title="Bible verses & daily topics"
          description="Receive daily Scripture and focused prayer topics to guide every neighborhood walk."
          icon={
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-7 w-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
            >
              <path
                d="M12 3.5a8.5 8.5 0 1 1-8.1 5.9"
                strokeLinecap="round"
                opacity="0.45"
              />
              <path
                d="M12 6.8a5.2 5.2 0 1 1-4.8 3.2"
                strokeLinecap="round"
                opacity="0.75"
              />
              <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
            </svg>
          }
        />
      </div>

      {/* Lower Orbital Grid: Left Cards + Center Phone + Right Cards */}
      <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:mt-6 lg:grid-cols-[1fr_minmax(380px,440px)_1fr]">
        {/* Left Column: 2 Staggered Cards */}
        <div className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-1 lg:justify-items-end lg:gap-12 lg:pt-8">
          <FeatureCard
            title="Church, city & country groups"
            description="Organise prayer groups by local church, city, or country and walk in unity."
            className="lg:-translate-x-8"
            icon={
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-7 w-7"
                fill="currentColor"
              >
                <rect x="4" y="4" width="7" height="7" rx="2" />
                <circle cx="16.5" cy="7.5" r="3.5" />
                <rect x="4" y="13" width="7" height="7" rx="2" />
                <rect x="13" y="13" width="7" height="7" rx="2" />
              </svg>
            }
          />

          <FeatureCard
            title="Church walk events"
            description="Tools for churches and pastors to create prayer-walk events and invite members."
            className="lg:translate-x-3"
            icon={
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-7 w-7"
                fill="currentColor"
              >
                <rect x="4" y="4" width="16" height="16" rx="4" opacity="0.25" />
                <path
                  d="M8.5 7v10M12 7v10M15.5 7v10"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <circle cx="8.5" cy="10" r="1.6" />
                <circle cx="12" cy="14" r="1.6" />
                <circle cx="15.5" cy="9.5" r="1.6" />
              </svg>
            }
          />
        </div>

        {/* Center Phone Mockup (bottom cropped by section overflow-hidden) */}
        <div className="relative mx-auto -mb-24 flex w-full max-w-[380px] justify-center pt-2 sm:-mb-28 sm:max-w-[420px] lg:-mb-32 lg:max-w-[440px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-12 bottom-12 rounded-full bg-[#0015ff]/20 blur-3xl"
          />
          <Image
            src="/images/mokup.png"
            alt="RevivalStep app features preview"
            width={1086}
            height={1448}
            className="relative z-10 h-auto mt-16 w-full object-contain drop-shadow-[0_24px_60px_rgba(0,0,0,0.9)]"
          />
        </div>

        {/* Right Column: 2 Staggered Cards */}
        <div className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-1 lg:justify-items-start lg:gap-12 lg:pt-8">
          <FeatureCard
            title="Private & moderated"
            description="Exact routes and personal prayer notes stay private; shared requests include review."
            className="lg:translate-x-8"
            icon={
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-7 w-7"
                fill="currentColor"
              >
                <path
                  d="M12 3 19 5.8v5.5c0 4.4-3 8-7 9.2-4-1.2-7-4.8-7-9.2V5.8L12 3Z"
                  opacity="0.28"
                />
                <circle
                  cx="12"
                  cy="11.5"
                  r="4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <path
                  d="M8.5 11.5h7M12 7.5c1.2 1.1 1.2 6.9 0 8M12 7.5c-1.2 1.1-1.2 6.9 0 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />
              </svg>
            }
          />

          <FeatureCard
            title="Answered prayer & languages"
            description="Share testimonies of answered prayer across communities, starting in English."
            className="lg:-translate-x-3"
            icon={
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-7 w-7"
                fill="currentColor"
              >
                <path d="M5 10.5a2 2 0 0 1 2-2h2.4l4.8-3.2A1 1 0 0 1 15.8 6v12a1 1 0 0 1-1.6.8L9.4 15.5H7a2 2 0 0 1-2-2v-3Z" />
                <path
                  d="M18.2 9.2a4.5 4.5 0 0 1 0 5.6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
              </svg>
            }
          />
        </div>
      </div>
    </section>
  );
}

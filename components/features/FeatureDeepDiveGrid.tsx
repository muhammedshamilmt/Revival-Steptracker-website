import Image from "next/image";
import type { ReactNode } from "react";
import { TextReveal } from "@/components/TextReveal";

interface DetailedFeature {
  badge: string;
  title: string;
  description: string;
  bullets: string[];
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  gradientClass: string;
  reverse?: boolean;
}

const DETAILED_FEATURES: DetailedFeature[] = [
  {
    badge: "Privacy & Mapping",
    title: "Personal prayer walks & private coverage map",
    description:
      "Track every walk or drive-along prayer session and watch your personal coverage map grow street by street. Your exact routes and personal prayer notes remain private to you—never exposed on public pages.",
    bullets: [
      "Private personal street coverage map visible only to you",
      "Walk and Drive prayer modes with automatic time & distance tracking",
      "Public pages only show combined totals without revealing individual paths",
    ],
    imageSrc: "/images/features/map.png",
    imageAlt: "RevivalStep private prayer coverage map",
    imageWidth: 539,
    imageHeight: 758,
    gradientClass:
      "bg-[linear-gradient(135deg,#0004ff_0%,#0015ff_52%,#38bdf8_100%)]",
  },
  {
    badge: "Daily Rhythm",
    title: "Bible verses & daily prayer topics",
    description:
      "Begin every walk grounded in Scripture. RevivalStep surfaces daily Bible verses and focused prayer topics for your neighborhood, church, and nation so you never run out of direction.",
    bullets: [
      "Curated daily Scripture paired with practical prayer prompts",
      "Reflect, tap Amen, or cycle to the next verse anytime",
      "Consistent weekly momentum streaks without noisy distractions",
    ],
    imageSrc: "/images/features/qoute.png",
    imageAlt: "RevivalStep daily Bible verse and prayer topics",
    imageWidth: 627,
    imageHeight: 758,
    gradientClass:
      "bg-[linear-gradient(225deg,#020617_0%,#0004ff_42%,#60a5fa_100%)]",
    reverse: true,
  },
  {
    badge: "Unified Impact",
    title: "Church, city & country prayer groups",
    description:
      "Connect with believers in your local church, across your city, or around your country. Combined totals celebrate collective walks, distance, and participation while keeping personal routes hidden.",
    bullets: [
      "Organise groups by local church, neighborhood, city, or nation",
      "Combined totals for walks, distance, and active participation",
      "Designed for pastors, prayer networks, and youth groups",
    ],
    imageSrc: "/images/features/leaderboard.png",
    imageAlt: "RevivalStep church and city prayer groups",
    imageWidth: 627,
    imageHeight: 758,
    gradientClass:
      "bg-[linear-gradient(315deg,#0004ff_0%,#1d4ed8_48%,#93c5fd_100%)]",
  },
  {
    badge: "Church Events & Sharing",
    title: "Create prayer-walk events & invite friends",
    description:
      "Equip churches and coordinators with simple tools to launch local prayer-walk events, invite members with a link, and turn prayer walking into a regular shared activity.",
    bullets: [
      "Event creation tools tailored for churches and prayer networks",
      "One-tap invites for youth groups, families, and friends",
      "Built for local church pilots expanding across the UK, Europe, America & India",
    ],
    imageSrc: "/images/features/share.png",
    imageAlt: "RevivalStep church prayer-walk events and sharing",
    imageWidth: 627,
    imageHeight: 758,
    gradientClass:
      "bg-[linear-gradient(45deg,#0004ff_0%,#0015ff_55%,#60a5fa_100%)]",
    reverse: true,
  },
];

interface PillarCard {
  title: string;
  description: string;
  icon: ReactNode;
}

const PILLAR_CARDS: PillarCard[] = [
  {
    title: "Moderated prayer requests",
    description:
      "Share prayer requests with your church or city group, backed by thoughtful review and privacy controls to keep every community safe and respectful.",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path
          d="M10 2.5 16 5v4.8c0 3.8-2.6 6.8-6 7.7-3.4-.9-6-3.9-6-7.7V5l6-2.5Z"
          strokeLinejoin="round"
        />
        <path
          d="m7.5 10 1.8 1.8 3.2-3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Testimonies of answered prayer",
    description:
      "Record answered prayers and encourage believers worldwide by sharing what God is doing across local streets and neighborhoods.",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path
          d="M10 16.5s-5.5-3.6-5.5-8A3.3 3.3 0 0 1 10 6.1a3.3 3.3 0 0 1 5.5 2.4c0 4.4-5.5 8-5.5 8Z"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Multi-language & global rollout",
    description:
      "Starting with a focused English pilot for local churches, then expanding to Christian communities across the UK, Europe, America, India, and beyond.",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <circle cx="10" cy="10" r="7" />
        <path d="M3.5 10h13M10 3a10.5 10.5 0 0 1 0 14M10 3a10.5 10.5 0 0 0 0 14" />
      </svg>
    ),
  },
];

export function FeatureDeepDiveGrid() {
  return (
    <section
      id="details"
      className="mx-auto w-full max-w-6xl bg-black px-5 py-24 sm:px-8 sm:py-32"
    >
      {/* Detailed Alternating Showcases */}
      <div className="space-y-24 sm:space-y-32">
        {DETAILED_FEATURES.map((item) => (
          <div
            key={item.title}
            className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14 lg:gap-20"
          >
            {/* Full-Bleed Gradient Image Card */}
            <div
              className={`${item.gradientClass} mx-auto h-[380px] w-full max-w-[340px] overflow-hidden rounded-[28px] shadow-[0_24px_70px_-20px_rgba(0,21,255,0.45)] sm:h-[440px] sm:max-w-[380px] ${item.reverse ? "md:order-2" : ""
                }`}
            >
              <Image
                src={item.imageSrc}
                alt={item.imageAlt}
                width={item.imageWidth}
                height={item.imageHeight}
                className="h-full w-full scale-[1.04] object-cover object-top"
              />
            </div>

            {/* Detailed Copy + Bullets */}
            <div className={item.reverse ? "md:order-1" : ""}>
              <TextReveal delay={0}>
                <span className="inline-block rounded-full border border-[#0015ff]/40 bg-[#0015ff]/15 px-3.5 py-1 text-xs font-medium text-blue-300">
                  {item.badge}
                </span>
              </TextReveal>

              <TextReveal delay={80}>
                <h2 className="mt-4 font-display text-2xl font-medium tracking-[-0.02em] leading-snug text-white sm:text-3xl">
                  {item.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                  {item.description}
                </p>
              </TextReveal>

              <TextReveal delay={140}>
                <ul className="mt-6 space-y-3">
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-zinc-300"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#0015ff]/25 text-blue-400"
                      >
                        <svg
                          viewBox="0 0 12 12"
                          className="h-2.5 w-2.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path
                            d="m2.5 6 2.2 2.2L9.5 3.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </TextReveal>
            </div>
          </div>
        ))}
      </div>

      {/* Additional 3-Column Feature Pillars */}
      <div className="mt-28 grid grid-cols-1 gap-5 md:grid-cols-3">
        {PILLAR_CARDS.map((card) => (
          <article
            key={card.title}
            className="rounded-[24px] bg-[#101013] p-7"
          >
            <div className="relative mb-5 h-11 w-11">
              <span
                aria-hidden="true"
                className="absolute -top-1.5 inset-x-0.5 h-11 rounded-[14px] bg-[#0004ff]/45"
              />
              <span className="relative flex h-11 w-11 items-center justify-center rounded-[14px] bg-gradient-to-b from-[#0015ff] to-[#0004ff] text-white shadow-sm">
                {card.icon}
              </span>
            </div>

            <TextReveal delay={60}>
              <h3 className="font-display text-lg font-medium tracking-tight text-white">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {card.description}
              </p>
            </TextReveal>
          </article>
        ))}
      </div>
    </section>
  );
}

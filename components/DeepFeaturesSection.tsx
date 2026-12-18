import Image from "next/image";
import { TextReveal } from "@/components/TextReveal";

interface ShowcaseItem {
  title: string;
  description: string;
  ctaLabel: string;
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  gradientClass: string;
  reverse?: boolean;
}

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  // {
  //   title: "Pray over every street with live city maps",
  //   description:
  //     "Follow interactive neighborhood routes, switch effortlessly between walking and driving, and cover your city in focused prayer.",
  //   ctaLabel: "Explore prayer maps",
  //   imageSrc: "/images/features/map.png",
  //   imageAlt: "RevivalStep city prayer map route screen",
  //   imageWidth: 539,
  //   imageHeight: 758,
  //   gradientClass:
  //     "bg-[linear-gradient(135deg,#0004ff_0%,#0015ff_52%,#38bdf8_100%)]",
  // },
  {
    title: "Bible verses and daily prayer topics",
    description:
      "Step out anchored in Scripture with daily Bible verses and guided prayer topics. Reflect, affirm, and pray over your neighborhood with clarity.",
    ctaLabel: "See daily topics",
    imageSrc: "/images/features/qoute.png",
    imageAlt: "RevivalStep daily Bible verse and prayer topic screen",
    imageWidth: 627,
    imageHeight: 758,
    gradientClass:
      "bg-[linear-gradient(225deg,#020617_0%,#0004ff_42%,#60a5fa_100%)]",
    reverse: true,
  },
  {
    title: "Combined church, city & global participation",
    description:
      "Public pages and prayer groups celebrate combined walks, distance, and participation across churches, cities, and countries—without revealing individual details.",
    ctaLabel: "View combined impact",
    imageSrc: "/images/features/leaderboard.png",
    imageAlt: "RevivalStep community participation totals screen",
    imageWidth: 627,
    imageHeight: 758,
    gradientClass:
      "bg-[linear-gradient(315deg,#0004ff_0%,#1d4ed8_48%,#93c5fd_100%)]",
  },
  {
    title: "Invite friends to walk & pray",
    description:
      "Invite friends, youth groups, and neighbors to join your church prayer-walk events, share milestones, and grow a shared prayer rhythm together.",
    ctaLabel: "Invite friends",
    imageSrc: "/images/features/share.png",
    imageAlt: "RevivalStep share prayer walk and testimonies screen",
    imageWidth: 627,
    imageHeight: 758,
    gradientClass:
      "bg-[linear-gradient(45deg,#0004ff_0%,#0015ff_55%,#60a5fa_100%)]",
    reverse: true,
  },
];

export function DeepFeaturesSection() {
  return (
    <section
      id="showcase"
      className="mx-auto w-full max-w-5xl px-5 py-24 sm:px-8 sm:py-32"
    >
      {/* Section Header */}
      <div className="mx-auto max-w-xl text-center">
        <TextReveal delay={0}>
          <p className="text-xs font-medium tracking-wide text-blue-400">
            More Features
          </p>
        </TextReveal>
        <TextReveal delay={100}>
          <h2 className="heading-spotlight mt-3 font-display text-3xl font-medium tracking-[-0.03em] sm:text-4xl md:text-[2.75rem] md:leading-[1.15]">
            Put the power in your hands
          </h2>
        </TextReveal>
      </div>

      {/* Alternating Feature Showcase Rows */}
      <div className="mt-16 space-y-20 sm:mt-20 sm:space-y-28">
        {SHOWCASE_ITEMS.map((item) => (
          <div
            key={item.title}
            className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14 lg:gap-20"
          >
            {/* Full-Bleed Image Card */}
            <div
              className={`${item.gradientClass} h-[380px] w-full overflow-hidden rounded-[40px] sm:h-[440px] ${item.reverse ? "md:order-2" : ""
                }`}
            >
              <Image
                src={item.imageSrc}
                alt={item.imageAlt}
                width={item.imageWidth}
                height={item.imageHeight}
                className="h-full w-full object-cover object-top"
              />
            </div>

            {/* Text Content */}
            <div className={item.reverse ? "md:order-1" : ""}>
              <TextReveal delay={60}>
                <h3 className="font-display text-2xl font-medium tracking-[-0.02em] leading-snug text-white sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                  {item.description}
                </p>
              </TextReveal>
              <div className="mt-7">
                <a
                  href="#home"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 px-5 py-2.5 text-xs font-medium text-white transition-colors hover:border-white/30 hover:bg-white/[0.06]"
                >
                  {item.ctaLabel}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

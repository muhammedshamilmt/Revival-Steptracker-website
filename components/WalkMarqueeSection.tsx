"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const PHRASES = [
  "Walk every street in prayer",
  "Move with daily purpose",
  "Cover your city together",
  "Step out in quiet faith",
];

const ROW_1 = [
  {
    src: "https://images.unsplash.com/photo-1652793822017-f06cfd41a0e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=400",
    alt: "Group walking down a sunlit city street",
  },
  {
    src: "https://images.unsplash.com/photo-1797017009040-a5de27633293?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=400",
    alt: "Person walking across a sunlit city crosswalk",
  },
  {
    src: "https://images.unsplash.com/photo-1793964323451-7947d7aade5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=400",
    alt: "Person walking on a bridge at golden hour",
  },
  {
    src: "https://images.unsplash.com/photo-1767630867135-5a7693b459bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=400",
    alt: "Wooden boardwalk winding through a sunset path",
  },
  {
    src: "https://images.unsplash.com/photo-1765808172117-575b52b24b6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=400",
    alt: "People walking along a sunlit city sidewalk",
  },
  {
    src: "https://images.unsplash.com/photo-1743618317080-28b58fbf9fd5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=400",
    alt: "Sunlight streaming through trees onto a walking path",
  },
];

const ROW_2 = [
  {
    src: "https://images.unsplash.com/photo-1781930264371-fbc9557a956f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=400",
    alt: "Silhouetted person walking on a morning street",
  },
  {
    src: "https://images.unsplash.com/photo-1790565815569-64e0193e6d62?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=400",
    alt: "Winding trail through a peaceful meadow",
  },
  {
    src: "https://images.unsplash.com/photo-1620501327127-5e36fa5912ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=400",
    alt: "Walker on a quiet neighborhood sidewalk",
  },
  {
    src: "https://images.unsplash.com/photo-1763102917338-adfc55f8ddad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=400",
    alt: "Covered walkway under clear blue sky",
  },
  {
    src: "https://images.unsplash.com/photo-1775919422014-b5bb2ab4d15d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=400",
    alt: "People crossing a city street together",
  },
  {
    src: "https://images.unsplash.com/photo-1705729207679-1c3033145f02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=400",
    alt: "Open walking path through a quiet field",
  },
];

const ROW_3 = [
  {
    src: "https://images.unsplash.com/photo-1657405220199-5426945e5c1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=400",
    alt: "Man walking down an urban street",
  },
  {
    src: "https://images.unsplash.com/photo-1794155523676-6e8dd00e1291?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=400",
    alt: "Walker along a tree-lined street",
  },
  {
    src: "https://images.unsplash.com/photo-1770981522225-81f644587a03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=400",
    alt: "Woman walking down a city avenue",
  },
  {
    src: "https://images.unsplash.com/photo-1785047508346-302814ff5b75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=400",
    alt: "Calm sunrise trail overlooking the water",
  },
  {
    src: "https://images.unsplash.com/photo-1776044911740-7c15fe1c2513?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=400",
    alt: "Tree-lined city street ready for a walk",
  },
  {
    src: "https://images.unsplash.com/photo-1429292394373-ddbcc6bb7468?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=400",
    alt: "Solitary walker on a quiet morning road",
  },
];

function MarqueeRow({
  items,
  direction,
}: {
  items: { src: string; alt: string }[];
  direction: "left" | "right";
}) {
  const repeated = [...items, ...items];

  return (
    <div className="flex w-full overflow-hidden">
      <div
        className={`flex shrink-0 gap-4 ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }`}
      >
        {repeated.map((item, idx) => (
          <div
            key={`${item.src}-${idx}`}
            className="relative h-36 w-36 shrink-0 overflow-hidden rounded-[20px] bg-zinc-900 sm:h-44 sm:w-44"
          >
            <Image
              src={item.src}
              alt={item.alt}
              width={400}
              height={400}
              className="h-full w-full object-cover brightness-[0.55]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function WalkMarqueeSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PHRASES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="community"
      className="relative mx-auto w-full max-w-7xl overflow-hidden py-24 sm:py-32"
    >
      {/* 3-Row Marquee Grid */}
      <div className="flex flex-col gap-4">
        <MarqueeRow items={ROW_1} direction="left" />
        <MarqueeRow items={ROW_2} direction="right" />
        <MarqueeRow items={ROW_3} direction="left" />
      </div>

      {/* Edge Vignettes fading into Pure Black */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-black via-black/75 to-transparent sm:w-44"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-black via-black/75 to-transparent sm:w-44"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-gradient-to-b from-black via-black/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-black via-black/70 to-transparent"
      />

      {/* Centered Changing Text Overlay (no background box, single big headline) */}
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-5 text-center">
        <div className="relative flex min-h-[6rem] w-full max-w-4xl items-center justify-center">
          {PHRASES.map((phrase, idx) => (
            <h2
              key={phrase}
              className={`font-display text-4xl font-semibold tracking-[-0.03em] text-white drop-shadow-[0_6px_32px_rgba(0,0,0,0.95)] transition-all duration-500 sm:text-5xl md:text-6xl lg:text-7xl ${
                idx === activeIndex
                  ? "translate-y-0 opacity-100"
                  : "absolute translate-y-2 opacity-0"
              }`}
            >
              {phrase}
            </h2>
          ))}
        </div>
      </div>
    </section>
  );
}

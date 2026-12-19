"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { BlueIphoneMockup } from "@/components/BlueIphoneMockup";
import { TextReveal } from "@/components/TextReveal";

const TOTAL_SCREENS = 26;

const SLIDES = Array.from({ length: TOTAL_SCREENS }, (_, idx) => {
  const num = String(idx + 1).padStart(2, "0");
  return {
    src: `/images/screens/screen-${num}.png`,
    alt: `RevivalStep app screen ${num}`,
    width: 1206,
    height: 2622,
  };
});

function SideScreenSlot({
  offset,
  activeIndex,
  onSelect,
  className,
}: {
  offset: number;
  activeIndex: number;
  onSelect: (index: number) => void;
  className: string;
}) {
  const targetIndex = (activeIndex + offset + SLIDES.length) % SLIDES.length;

  return (
    <button
      type="button"
      onClick={() => onSelect(targetIndex)}
      aria-label={`View ${SLIDES[targetIndex].alt}`}
      className={`relative aspect-[1206/2622] shrink-0 cursor-pointer overflow-hidden rounded-[28px] bg-[#060916] transition-transform duration-700 ease-out focus:outline-none ${className}`}
    >
      {SLIDES.map((slide, idx) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          width={slide.width}
          height={slide.height}
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-in-out ${
            idx === targetIndex
              ? "scale-100 opacity-100"
              : "pointer-events-none scale-95 opacity-0"
          }`}
        />
      ))}
    </button>
  );
}

export function ScreenMarqueeSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="screens"
      className="relative mx-auto w-full max-w-7xl overflow-hidden bg-black px-4 py-24 sm:px-8 sm:py-32"
    >
      {/* Section Header */}
      <div className="mx-auto max-w-xl text-center">
        <TextReveal delay={0}>
          <p className="text-xs font-medium tracking-wide text-blue-400">
            Inside the App
          </p>
        </TextReveal>
        <TextReveal delay={100}>
          <h2 className="heading-spotlight mt-3 font-display text-3xl font-medium tracking-[-0.03em] sm:text-4xl md:text-[2.75rem] md:leading-[1.15]">
            Designed for every
            <br />
            moment of your walk
          </h2>
        </TextReveal>
      </div>

      {/* 5-Slot Screen Showcase (Center Blue iPhone + Smooth Crossfading Side Images) */}
      <div className="relative mt-14 flex items-center justify-center gap-4 sm:gap-7">
        {/* Far Left */}
        <SideScreenSlot
          offset={-2}
          activeIndex={activeIndex}
          onSelect={setActiveIndex}
          className="hidden w-[160px] opacity-25 lg:block"
        />

        {/* Near Left */}
        <SideScreenSlot
          offset={-1}
          activeIndex={activeIndex}
          onSelect={setActiveIndex}
          className="hidden w-[185px] opacity-65 sm:block sm:w-[205px]"
        />

        {/* Center Blue Titanium iPhone Mockup */}
        <div className="relative z-20 shrink-0">
          <BlueIphoneMockup className="w-[240px] drop-shadow-[0_24px_80px_rgba(0,21,255,0.45)] sm:w-[275px]">
            {SLIDES.map((slide, idx) => (
              <Image
                key={slide.src}
                src={slide.src}
                alt={slide.alt}
                width={slide.width}
                height={slide.height}
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-in-out ${
                  idx === activeIndex
                    ? "scale-100 opacity-100"
                    : "pointer-events-none scale-[1.03] opacity-0"
                }`}
              />
            ))}
          </BlueIphoneMockup>
        </div>

        {/* Near Right */}
        <SideScreenSlot
          offset={1}
          activeIndex={activeIndex}
          onSelect={setActiveIndex}
          className="hidden w-[185px] opacity-65 sm:block sm:w-[205px]"
        />

        {/* Far Right */}
        <SideScreenSlot
          offset={2}
          activeIndex={activeIndex}
          onSelect={setActiveIndex}
          className="hidden w-[160px] opacity-25 lg:block"
        />

        {/* Left & Right Black Edge Vignettes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-30 w-16 bg-gradient-to-r from-black via-black/80 to-transparent sm:w-36"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-30 w-16 bg-gradient-to-l from-black via-black/80 to-transparent sm:w-36"
        />
        {/* Mobile Top & Bottom Edge Gradients */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-30 h-14 bg-gradient-to-b from-black via-black/60 to-transparent sm:hidden"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-20 bg-gradient-to-t from-black via-black/75 to-transparent sm:hidden"
        />
      </div>
    </section>
  );
}

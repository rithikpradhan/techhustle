"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { SERVICE_PILLARS } from "@/data/siteContent";

function ServiceTopicPhoto({ number, label, imageUrl, imageAlt }) {
  return (
    <div className="relative w-full max-w-[168px] shrink-0 overflow-hidden rounded-2xl border-2 border-white bg-[#141414] shadow-[0_14px_30px_-10px_rgba(20,20,20,0.28)] sm:max-w-[240px]">
      <div className="relative aspect-[16/10] w-full">
        <Image
          src={imageUrl}
          alt={imageAlt}
          width={800}
          height={500}
          className="h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10"
        />
        <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#141414] shadow-xs backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff5a1f]" aria-hidden="true" />
          <span>#{number}</span>
        </span>
        <span className="absolute bottom-2 left-2.5 text-[10px] font-semibold tracking-[0.16em] text-white/95 uppercase">
          {label}
        </span>
      </div>
    </div>
  );
}

function HalftoneIconMark() {
  const dots = [
    [1, 0], [2, 0], [3, 0], [4, 0],
    [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1],
    [0, 2], [1, 2], [4, 2], [5, 2],
    [0, 3], [1, 3], [2, 3], [3, 3], [4, 3],
    [0, 4], [1, 4], [2, 4],
    [1, 5],
  ];
  return (
    <div
      aria-hidden="true"
      className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/80 p-2.5 shadow-xs sm:flex"
    >
      <svg viewBox="0 0 24 24" className="h-full w-full text-[#27272a]">
        {dots.map(([x, y]) => (
          <circle
            key={`${x}-${y}`}
            cx={3.5 + x * 3.2}
            cy={3.5 + y * 3.2}
            r="1.15"
            fill="currentColor"
          />
        ))}
      </svg>
    </div>
  );
}

function ServiceCardBody({ pillar, index, onOpenEnquiry }) {
  return (
    <div className="flex h-full flex-col justify-between rounded-[28px] border border-[#ded6ce] bg-gradient-to-br from-[#f2eeea] via-[#ece8e3] to-[#e6e1db] p-5 text-[#141414] shadow-[-24px_0_48px_-14px_rgba(20,20,20,0.16)] sm:p-9 lg:p-11">
      {/* Top Row: Topic Photo Frame Left + Pill Tag & Headline Right */}
      <div className="flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-start">
        <ServiceTopicPhoto
          number={pillar.number}
          label={pillar.stampLabel}
          imageUrl={pillar.imageUrl}
          imageAlt={pillar.imageAlt}
        />

        <div className="md:w-[60%]">
          {/* Connected Twin White Pills */}
          <div className="inline-flex flex-wrap items-center gap-y-1">
            <span className="rounded-md bg-white px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#ff5a1f] shadow-xs sm:text-[11px]">
              {pillar.number}
            </span>
            <span className="h-[1px] w-3 bg-[#d5cdc4]" aria-hidden="true" />
            <span className="rounded-md bg-white px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#27272a] shadow-xs sm:px-3 sm:text-[11px] sm:tracking-[0.14em]">
              {pillar.title}
            </span>
          </div>

          <h2 className="mt-3.5 text-[1.15rem] font-normal leading-[1.24] tracking-[-0.02em] text-[#141414] sm:mt-5 sm:text-2xl lg:text-[1.72rem]">
            {pillar.headline}
          </h2>
        </div>
      </div>

      {/* Bottom Row: Giant Numeral Left + Halftone Mark & Pill Chips Right */}
      <div className="mt-5 flex flex-col justify-between gap-4 sm:mt-8 sm:gap-6 md:flex-row md:items-end">
        <div className="flex items-end justify-between gap-4">
          <span
            style={{ fontFamily: "var(--font-nohemi), Nohemi, sans-serif" }}
            className="text-[3.25rem] font-medium leading-[0.82] tracking-[-0.04em] text-[#141414] sm:text-[6.25rem] lg:text-[7.25rem]"
          >
            {index + 1}
          </span>
        </div>

        <div className="flex flex-col items-start gap-3 sm:gap-4 md:w-[60%]">
          <div className="flex items-end gap-3">
            <HalftoneIconMark />

            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {pillar.deliverables.map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[10px] font-medium text-[#141414] shadow-xs sm:px-3.5 sm:py-1.5 sm:text-xs"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ff5a1f]" aria-hidden="true" />
                  <span>{chip}</span>
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenEnquiry?.(pillar.title)}
            className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-4 py-2 text-[11px] font-semibold text-white transition hover:bg-[#ff5a1f] sm:px-5 sm:text-xs"
          >
            <span>Start with {pillar.title}</span>
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function OverlappingScrollCard({
  pillar,
  index,
  total,
  progress,
  onOpenEnquiry,
}) {
  const stepSpan = 1 / Math.max(1, total - 1);
  const enterStart = (index - 1) * stepSpan;
  const enterEnd = index * stepSpan;
  const nextEnd = Math.min(1, (index + 1) * stepSpan);
  const prevPeek = Math.max(0, enterStart - stepSpan);

  const isFirst = index === 0;
  const isLast = index === total - 1;

  let xIn;
  let xOut;
  if (isFirst) {
    xIn = [0, nextEnd];
    xOut = ["0%", "-2.5%"];
  } else if (index === 1) {
    xIn = [0, enterEnd, nextEnd];
    xOut = ["103%", "0%", "-2.5%"];
  } else if (isLast) {
    xIn = prevPeek > 0 ? [0, prevPeek, enterStart, enterEnd] : [0, enterStart, enterEnd];
    xOut = prevPeek > 0 ? ["114%", "114%", "103%", "0%"] : ["114%", "103%", "0%"];
  } else if (prevPeek > 0) {
    xIn = [0, prevPeek, enterStart, enterEnd, nextEnd];
    xOut = ["114%", "114%", "103%", "0%", "-2.5%"];
  } else {
    xIn = [0, enterStart, enterEnd, nextEnd];
    xOut = ["114%", "103%", "0%", "-2.5%"];
  }

  const x = useTransform(progress, xIn, xOut);

  const scale = useTransform(
    progress,
    isLast ? [0, 1] : isFirst ? [0, nextEnd] : [enterEnd, nextEnd],
    isLast ? [1, 1] : [1, 0.935]
  );

  const opacity = useTransform(
    progress,
    isLast ? [0, 1] : isFirst ? [0, nextEnd] : [enterEnd, nextEnd],
    isLast ? [1, 1] : [1, 0.72]
  );

  return (
    <motion.div
      style={{
        x,
        scale,
        opacity,
        zIndex: index + 1,
      }}
      className="absolute inset-0 will-change-transform"
    >
      <ServiceCardBody
        pillar={pillar}
        index={index}
        onOpenEnquiry={onOpenEnquiry}
      />
    </motion.div>
  );
}

export default function ServiceDeckCards({ onOpenEnquiry }) {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.25,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const step = Math.min(
      SERVICE_PILLARS.length - 1,
      Math.max(0, Math.round(latest * (SERVICE_PILLARS.length - 1)))
    );
    setActiveIndex(step);
  });

  const jumpToCard = (idx) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const maxScrollable = Math.max(1, trackRef.current.offsetHeight - window.innerHeight);
    const targetY = trackTop + (idx / (SERVICE_PILLARS.length - 1)) * maxScrollable;
    window.scrollTo({
      top: targetY,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  if (prefersReducedMotion) {
    return (
      <section className="mx-auto max-w-5xl space-y-6 px-5 py-12 sm:px-8">
        {SERVICE_PILLARS.map((pillar, idx) => (
          <div key={pillar.number} className="min-h-[400px]">
            <ServiceCardBody
              pillar={pillar}
              index={idx}
              onOpenEnquiry={onOpenEnquiry}
            />
          </div>
        ))}
      </section>
    );
  }

  return (
    <section
      ref={trackRef}
      aria-label="Interactive scrolling service cards"
      className="relative h-[380vh] w-full bg-white"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-x-clip px-4 pt-16 sm:px-8">
        {/* Progress Step Pills */}
        <div className="mb-4 flex max-w-full flex-nowrap items-center gap-2 overflow-x-auto pb-1 sm:mb-5 sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0">
          {SERVICE_PILLARS.map((pillar, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={pillar.number}
                type="button"
                onClick={() => jumpToCard(idx)}
                className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold whitespace-nowrap transition ${
                  isActive
                    ? "bg-[#ff5a1f] text-white shadow-[0_6px_16px_rgba(255,90,31,0.3)]"
                    : "bg-[#f3eee8] text-[#6d645d] hover:bg-[#eae2d9] hover:text-[#141414]"
                }`}
              >
                {pillar.number} · {pillar.stampLabel}
              </button>
            );
          })}
        </div>

        {/* Overlapping Card Stage */}
        <div className="relative h-[550px] w-full max-w-[920px] sm:h-[520px] lg:h-[530px]">
          {SERVICE_PILLARS.map((pillar, idx) => (
            <OverlappingScrollCard
              key={pillar.number}
              pillar={pillar}
              index={idx}
              total={SERVICE_PILLARS.length}
              progress={smoothProgress}
              onOpenEnquiry={onOpenEnquiry}
            />
          ))}
        </div>

        <p className="mt-4 text-[11px] font-medium tracking-wider text-[#847770] uppercase">
          Scroll to reveal each service ({activeIndex + 1} / {SERVICE_PILLARS.length})
        </p>
      </div>
    </section>
  );
}


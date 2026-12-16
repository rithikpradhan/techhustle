"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const SHOWCASE_PILLARS = [
  {
    id: "engineering",
    tabTitle: "Web & Software",
    leftHeading: "Engineering",
    leftBody:
      "We turn complex business workflows into dependable websites, custom web applications, CRM/ERP platforms, and mobile apps that your team can actually rely on every day.",
    cardTitle: "Custom Engineering",
    cardSubtitle: "Websites, web applications, CRM & ERP systems built around your workflow.",
    metaLeft: "Full-Stack",
    metaRight: "Web & Mobile",
    gradient: "linear-gradient(110deg, #9a4722 0%, #f57c00 58%, #ffa726 100%)",
    baseTilt: -3,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M8 9L4 12L8 15M16 9L20 12L16 15M13.5 7L10.5 17"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "infrastructure",
    tabTitle: "Cloud & Systems",
    leftHeading: "Infrastructure",
    leftBody:
      "From Google Workspace and business email setup to office Wi-Fi, LAN cabling, servers, and cloud environments, we keep your operational backbone fast and secure.",
    cardTitle: "Cloud & Workspace",
    cardSubtitle: "Business email, domains, servers, and office networks configured cleanly.",
    metaLeft: "Infrastructure",
    metaRight: "Cloud & LAN",
    gradient: "linear-gradient(110deg, #f39221 0%, #c8a2c8 62%, #d8bfd8 100%)",
    baseTilt: 2,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M7 18H17.5C19.433 18 21 16.433 21 14.5C21 12.695 19.634 11.21 17.88 11.022C17.27 8.153 14.722 6 11.667 6C8.169 6 5.333 8.836 5.333 12.333C5.333 12.567 5.346 12.798 5.371 13.025C3.998 13.437 3 14.711 3 16.222C3 17.204 3.796 18 4.778 18H7Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "growth",
    tabTitle: "Growth & Support",
    leftHeading: "Continuity",
    leftBody:
      "Technology should keep working after launch. We combine SEO, lead-generation pipelines, and proactive remote or onsite maintenance into one steady partnership.",
    cardTitle: "Growth & Care",
    cardSubtitle: "SEO, lead workflows, backups, and responsive remote/onsite IT support.",
    metaLeft: "Operations",
    metaRight: "Ongoing Care",
    gradient: "linear-gradient(110deg, #8e3f1d 0%, #ee7414 55%, #f5b982 100%)",
    baseTilt: -2,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 16L9.5 10.5L13.5 14.5L20 8M20 8H15M20 8V13"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export default function ShowcaseSection({ onOpenEnquiry }) {
  const [activeId, setActiveId] = useState(SHOWCASE_PILLARS[0].id);
  const [direction, setDirection] = useState(1);
  const prefersReducedMotion = useReducedMotion();
  const statementRef = useRef(null);
  const showcaseRef = useRef(null);

  const handleSelectPillar = (nextId) => {
    if (nextId === activeId) return;
    const prevIdx = SHOWCASE_PILLARS.findIndex((p) => p.id === activeId);
    const nextIdx = SHOWCASE_PILLARS.findIndex((p) => p.id === nextId);
    setDirection(nextIdx >= prevIdx ? 1 : -1);
    setActiveId(nextId);
  };

  // Scroll-scrubbed transition from hero blur into the warm cream statement band
  const { scrollYProgress: statementScroll } = useScroll({
    target: statementRef,
    offset: ["start 95%", "center 48%"],
  });
  const smoothStatement = useSpring(statementScroll, {
    stiffness: 115,
    damping: 24,
    mass: 0.25,
  });

  const horizonY = useTransform(smoothStatement, [0, 1], [28, 0]);
  const horizonScaleX = useTransform(smoothStatement, [0, 1], [0.92, 1.03]);
  const statementLeftX = useTransform(smoothStatement, [0, 1], [-34, 0]);
  const statementLeftOpacity = useTransform(smoothStatement, [0, 0.75], [0.28, 1]);
  const beamScaleX = useTransform(smoothStatement, [0.1, 1], [0.08, 1]);
  const statementRightY = useTransform(smoothStatement, [0, 1], [26, 0]);
  const statementRightOpacity = useTransform(smoothStatement, [0.08, 0.9], [0.22, 1]);
  const statementRightBlur = useTransform(
    smoothStatement,
    [0, 0.85],
    ["blur(5px)", "blur(0px)"]
  );

  // Scroll-scrubbed depth choreography for the 3-column phone & tilted cards section
  const { scrollYProgress: showcaseScroll } = useScroll({
    target: showcaseRef,
    offset: ["start end", "end start"],
  });
  const smoothShowcase = useSpring(showcaseScroll, {
    stiffness: 105,
    damping: 24,
    mass: 0.25,
  });

  const circleScale = useTransform(smoothShowcase, [0.1, 0.65], [0.92, 1.04]);
  const phoneParallaxY = useTransform(smoothShowcase, [0.05, 0.85], [24, -6]);
  const cardShift0 = useTransform(smoothShowcase, [0.1, 0.85], [16, -8]);
  const cardShift1 = useTransform(smoothShowcase, [0.1, 0.85], [24, -2]);
  const cardShift2 = useTransform(smoothShowcase, [0.1, 0.85], [32, 6]);
  const cardShifts = [cardShift0, cardShift1, cardShift2];

  const activeIndex = SHOWCASE_PILLARS.findIndex((item) => item.id === activeId);
  const activePillar =
    SHOWCASE_PILLARS[activeIndex >= 0 ? activeIndex : 0] || SHOWCASE_PILLARS[0];
  const orderedPhonePillars = [
    activePillar,
    ...SHOWCASE_PILLARS.filter((p) => p.id !== activePillar.id),
  ];

  return (
    <>
      {/* Part 1: Warm Cream Two-Column Statement Band with Scroll-Driven Horizon & Blur Reveal */}
      <section
        ref={statementRef}
        className="relative overflow-x-clip bg-[#f7efe5] px-5 py-16 text-[#18181b] sm:px-8 sm:py-24"
      >
        {/* Subtle curved cream horizon ridge rising smoothly through the hero blur */}
        <motion.div
          aria-hidden="true"
          style={
            prefersReducedMotion
              ? undefined
              : { y: horizonY, scaleX: horizonScaleX }
          }
          className="pointer-events-none absolute -top-7 left-1/2 h-12 w-[94%] -translate-x-1/2 rounded-t-[100%] bg-[#f7efe5]/85 blur-md sm:-top-9 sm:h-14"
        />

        <div className="relative z-10 mx-auto grid max-w-5xl items-start gap-8 md:grid-cols-12 md:gap-12">
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { x: statementLeftX, opacity: statementLeftOpacity }
            }
            className="md:col-span-6"
          >
            <h2 className="text-[1.75rem] font-medium leading-[1.18] tracking-[-0.02em] text-[#141414] sm:text-[2.15rem]">
              Technology purpose-built,
              <br />
              to power your business.
            </h2>

            {/* Scroll-scrubbed warm accent hairline beam */}
            <motion.div
              aria-hidden="true"
              style={
                prefersReducedMotion
                  ? undefined
                  : { scaleX: beamScaleX, transformOrigin: "left center" }
              }
              className="mt-5 h-[2px] w-36 rounded-full bg-gradient-to-r from-[#ff5a1f] via-[#ffa726] to-transparent"
            />
          </motion.div>

          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : {
                    y: statementRightY,
                    opacity: statementRightOpacity,
                    filter: statementRightBlur,
                  }
            }
            className="md:col-span-6"
          >
            <p className="max-w-md text-[15px] leading-relaxed text-[#27272a] sm:text-base">
              From planning and implementation to support and improvement, our aim
              is to make technology useful, dependable and easier to manage.
            </p>
            <p className="mt-3 text-xs font-medium tracking-wide text-[#78716c]">
              Tech Hustle Solutions
            </p>
          </motion.div>
        </div>
      </section>

      {/* Part 2: Pure White Centered Question + 3-Column Interactive Showcase */}
      <section
        id="services"
        ref={showcaseRef}
        className="overflow-x-clip bg-white px-5 py-20 text-[#141414] sm:px-8 lg:py-28"
      >
        <div className="mx-auto max-w-6xl">
          <motion.h2
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
            className="mx-auto max-w-3xl text-center text-[1.95rem] font-medium leading-[1.16] tracking-[-0.025em] text-[#111827] sm:text-[2.65rem] lg:text-[3rem]"
          >
            How can technology help teams
            <br />
            build faster &amp; scale with clarity?
          </motion.h2>

          {/* 3-Column Visual Layout with synchronized click choreography */}
          <LayoutGroup id="showcase-pillars">
            <div className="mt-16 grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
              {/* Left Column: Kinetic Icon Badge + Blur-Morph Editorial Copy */}
              <div className="lg:col-span-4">
                <motion.div
                  key={`badge-${activePillar.id}`}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { scale: 0.8, rotate: direction * -25 }
                  }
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 340, damping: 20 }}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#f59e0b]/25 text-[#d97706] ring-4 ring-[#f59e0b]/10"
                >
                  {activePillar.icon}
                </motion.div>

                <div className="min-h-[175px]">
                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                      key={activePillar.id}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, y: direction * 18, filter: "blur(6px)" }
                      }
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { opacity: 0, y: direction * -14, filter: "blur(5px)" }
                      }
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <h3 className="mt-5 text-2xl font-medium tracking-tight text-[#111827]">
                        {activePillar.leftHeading}
                      </h3>

                      <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#71717a]">
                        {activePillar.leftBody}
                      </p>

                      <button
                        type="button"
                        onClick={() => onOpenEnquiry?.(activePillar.tabTitle)}
                        className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#e85d04] transition hover:gap-2.5"
                      >
                        <span>Start with {activePillar.leftHeading}</span>
                        <span aria-hidden="true">→</span>
                      </button>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Center Column: Soft Orange Halo Circle + Phone Popping Up From Inside */}
              <div className="relative flex items-end justify-center lg:col-span-4">
                <div className="relative flex h-[500px] w-[308px] items-end justify-center sm:h-[575px] sm:w-[390px]">
                  {/* Soft radiant orange circle anchored at bottom with subtle selection ripple */}
                  <motion.div
                    aria-hidden="true"
                    key={`halo-${activePillar.id}`}
                    initial={prefersReducedMotion ? false : { scale: 0.94 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 220, damping: 18 }}
                    style={
                      prefersReducedMotion
                        ? {
                            background:
                              "radial-gradient(circle at 45% 40%, #ffbe73 0%, #ff9b3d 55%, #f28429 100%)",
                          }
                        : {
                            scale: circleScale,
                            background:
                              "radial-gradient(circle at 45% 40%, #ffbe73 0%, #ff9b3d 55%, #f28429 100%)",
                          }
                    }
                    className="pointer-events-none absolute bottom-0 left-0 h-[308px] w-[308px] rounded-full sm:h-[390px] sm:w-[390px]"
                  />

                  {/* Semicircular bottom clipping stage with generous top headroom so header never clips */}
                  <div className="relative z-10 flex h-full w-full items-end justify-center overflow-hidden rounded-b-[154px] sm:rounded-b-[195px]">
                    <motion.div
                      style={prefersReducedMotion ? undefined : { y: phoneParallaxY }}
                      className="flex items-end justify-center"
                    >
                      <motion.div
                        initial={prefersReducedMotion ? false : { y: 80, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        animate={
                          prefersReducedMotion
                            ? undefined
                            : {
                                rotateZ: (activeIndex - 1) * 0.9,
                              }
                        }
                        transition={{
                          y: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                          opacity: { duration: 0.5 },
                          rotateZ: { type: "spring", stiffness: 260, damping: 20 },
                        }}
                        className="w-[252px] rounded-t-[30px] border border-b-0 border-white/45 bg-gradient-to-b from-[#6f6158]/95 via-[#9d7a5b]/95 to-[#f58a24] px-3.5 pb-8 pt-4 text-white shadow-[0_28px_60px_-15px_rgba(120,53,15,0.4)] backdrop-blur-xl sm:w-[322px] sm:rounded-t-[34px] sm:px-5 sm:pb-12 sm:pt-6"
                      >
                        {/* Mockup Top Header */}
                        <div className="flex items-center justify-between px-1 pb-3 pt-0.5 text-xs font-medium text-white/90 sm:pb-4 sm:pt-1">
                          <span className="text-base opacity-80">‹</span>
                          <span className="text-sm font-semibold tracking-wide sm:text-[15px]">Solutions</span>
                          <span className="h-2 w-2 rounded-full bg-[#38bdf8]" />
                        </div>

                        {/* Phase indicator */}
                        <div className="mb-2 flex items-center justify-between px-1 text-[10px] text-white/80 sm:mb-2.5 sm:text-[11px]">
                          <span className="flex items-center gap-1.5">
                            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white/25 text-[9px]">
                              ✓
                            </span>
                            Step 0{activeIndex + 1}
                          </span>
                          <span>Tech Hustle</span>
                        </div>

                        {/* Warm Welcome Pill with smooth slide-morph */}
                        <div className="mb-3 overflow-hidden rounded-xl bg-[#fbe6c2] px-3.5 py-2.5 text-xs font-semibold text-[#451a03] sm:mb-4 sm:px-4 sm:py-3 sm:text-[13px]">
                          <AnimatePresence mode="wait">
                            <motion.div
                              key={activePillar.tabTitle}
                              initial={
                                prefersReducedMotion
                                  ? false
                                  : { opacity: 0, x: direction * 14 }
                              }
                              animate={{ opacity: 1, x: 0 }}
                              exit={
                                prefersReducedMotion
                                  ? undefined
                                  : { opacity: 0, x: direction * -14 }
                              }
                              transition={{ duration: 0.22, ease: "easeOut" }}
                              className="flex items-center justify-between"
                            >
                              <span>{activePillar.tabTitle}</span>
                              <span aria-hidden="true">›</span>
                            </motion.div>
                          </AnimatePresence>
                        </div>

                        <div className="mb-2 flex items-center gap-1.5 px-1 text-[10px] text-white/85 sm:mb-2.5 sm:text-[11px]">
                          <span className="h-3.5 w-3.5 rounded-full border border-white/45" />
                          <span>Active Scope</span>
                        </div>

                        {/* Shared-Layout Reordering Card Elevator inside the Phone */}
                        <div className="space-y-2 sm:space-y-2.5">
                          {orderedPhonePillars.map((item) => {
                            const isPrimary = item.id === activePillar.id;
                            return (
                              <motion.button
                                key={item.id}
                                layout={!prefersReducedMotion}
                                type="button"
                                onClick={() => handleSelectPillar(item.id)}
                                transition={{
                                  layout: {
                                    type: "spring",
                                    stiffness: 320,
                                    damping: 28,
                                  },
                                }}
                                className={`w-full rounded-2xl text-left transition-colors ${
                                  isPrimary
                                    ? "bg-white p-3 text-[#18181b] shadow-lg sm:p-4"
                                    : "border border-white/25 bg-white/14 p-2.5 text-white hover:bg-white/22 sm:p-3.5"
                                }`}
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <div>
                                    <p
                                      className={`text-[13px] font-semibold ${
                                        isPrimary ? "text-[#111827]" : "text-white"
                                      }`}
                                    >
                                      {item.cardTitle}
                                    </p>
                                    <p
                                      className={`mt-1 text-xs leading-snug ${
                                        isPrimary
                                          ? "text-slate-500"
                                          : "line-clamp-1 text-[11px] text-white/85"
                                      }`}
                                    >
                                      {item.cardSubtitle}
                                    </p>
                                  </div>
                                  <span
                                    className={`text-sm ${
                                      isPrimary ? "text-slate-400" : "text-white/80"
                                    }`}
                                  >
                                    ›
                                  </span>
                                </div>

                                {isPrimary && (
                                  <motion.div
                                    initial={
                                      prefersReducedMotion ? false : { opacity: 0 }
                                    }
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.2 }}
                                    className="mt-3 flex items-center gap-3.5 text-[11px] font-medium text-slate-400"
                                  >
                                    <span>◎ {item.metaLeft}</span>
                                    <span>◷ {item.metaRight}</span>
                                  </motion.div>
                                )}
                              </motion.button>
                            );
                          })}
                        </div>
                      </motion.div>
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Right Column: 3 Tilted Stacked Gradient Tabs with Spring Deck Lift */}
              <div className="mt-4 flex flex-col items-center justify-center space-y-3 lg:col-span-4 lg:mt-0 lg:items-end">
                {SHOWCASE_PILLARS.map((pillar, idx) => {
                  const isActive = pillar.id === activePillar.id;
                  return (
                    <motion.button
                      key={pillar.id}
                      type="button"
                      onClick={() => handleSelectPillar(pillar.id)}
                      style={{
                        background: pillar.gradient,
                        ...(prefersReducedMotion ? {} : { y: cardShifts[idx] }),
                      }}
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : {
                              x: isActive ? -6 : 0,
                              rotate: isActive ? 0 : pillar.baseTilt,
                              scale: isActive ? 1.03 : 0.98,
                            }
                      }
                      whileHover={
                        prefersReducedMotion
                          ? undefined
                          : { scale: isActive ? 1.04 : 1.01, x: isActive ? -8 : -4 }
                      }
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                      transition={{ type: "spring", stiffness: 300, damping: 22 }}
                      className={`relative w-full max-w-[288px] rounded-2xl px-4 py-3.5 text-left text-white shadow-[0_14px_30px_-10px_rgba(180,83,9,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff5a1f] sm:max-w-[300px] ${
                        isActive ? "ring-2 ring-[#ff5a1f]/45 shadow-[0_22px_38px_-10px_rgba(232,93,4,0.45)]" : "opacity-90"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeDeckIndicator"
                          transition={{ type: "spring", stiffness: 380, damping: 28 }}
                          className="absolute -left-2.5 top-1/2 h-6 w-1.5 -translate-y-1/2 rounded-full bg-[#ff5a1f] shadow-[0_0_12px_rgba(255,90,31,0.75)]"
                        />
                      )}

                      <div className="flex items-center gap-3.5">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                          {pillar.icon}
                        </span>
                        <div>
                          <p className="text-sm font-semibold leading-tight text-white">
                            {pillar.tabTitle}
                          </p>
                          <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-white/90">
                            {pillar.cardSubtitle}
                          </p>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </LayoutGroup>
        </div>
      </section>
    </>
  );
}


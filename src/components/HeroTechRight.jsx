"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const CLOUD_CARDS = [
  {
    title: "Mobile & Web Apps",
    detail: "Android, iOS & responsive business platforms",
    badge: "Active",
  },
  {
    title: "Cloud & Workspace",
    detail: "Servers, business email & office LAN setup",
    badge: "99.9%",
  },
  {
    title: "IT & Growth Systems",
    detail: "CRM workflows, SEO & ongoing IT support",
    badge: "24/7",
  },
];

export default function HeroTechRight({
  pointerOffset,
  reducedMotion,
  compact = false,
}) {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const id = setInterval(() => {
      setActiveIdx((i) => (i + 1) % CLOUD_CARDS.length);
    }, 2800);
    return () => clearInterval(id);
  }, [reducedMotion]);

  const current = CLOUD_CARDS[activeIdx];

  return (
    <div
      className={`relative flex items-center justify-center select-none ${
        compact
          ? "h-[430px] w-[280px]"
          : "h-[480px] w-[350px] lg:h-[540px] lg:w-[400px] xl:w-[430px]"
      }`}
      style={{ perspective: 1200 }}
    >
      {/* Subtle warm halo matching ShowcaseSection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-80 w-80 rounded-full opacity-60 blur-3xl"
        style={{
          background: "radial-gradient(circle, #ffe3b3 0%, rgba(255,160,64,0) 72%)",
        }}
      />

      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                y: [0, 9, 0],
                rotateY: -16 + (pointerOffset?.x || 0) * 0.45,
                rotateX: 6 - (pointerOffset?.y || 0) * 0.35,
              }
        }
        transition={{
          y: { duration: 6.2, repeat: Infinity, ease: "easeInOut" },
          rotateY: { type: "spring", stiffness: 90, damping: 16 },
          rotateX: { type: "spring", stiffness: 90, damping: 16 },
        }}
        style={{
          transformStyle: "preserve-3d",
          transform: "rotateY(-16deg) rotateX(6deg)",
        }}
        className={
          compact
            ? "relative w-[245px]"
            : "relative w-[265px] lg:w-[295px] xl:w-[315px]"
        }
      >
        {/* Sleek Taller Frosted Glass Smartphone matching ShowcaseSection */}
        <div
          className={`flex flex-col justify-between gap-3 rounded-[34px] border border-white/55 bg-gradient-to-b from-[#6e5f54]/92 via-[#9b7654]/92 to-[#f58a24]/95 p-4 text-white shadow-[0_32px_70px_-14px_rgba(110,42,0,0.48)] backdrop-blur-xl lg:p-5 ${
            compact ? "min-h-[340px]" : "min-h-[440px] lg:min-h-[500px]"
          }`}
        >
          <div className="flex flex-1 flex-col">
            {/* Dynamic Notch */}
            <div className="mx-auto mb-3.5 h-1.5 w-14 rounded-full bg-white/30" />

            {/* Header */}
            <div className="flex items-center justify-between px-1 pb-3.5">
              <span className="text-sm font-semibold tracking-wide text-white">
                Tech Hustle
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-medium text-[#fbe6c2]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#fbe6c2]" />
                Live
              </span>
            </div>

            {/* Warm Cream Highlight Pill */}
            <div className="mb-3.5 rounded-xl bg-[#fbe6c2] px-3.5 py-3 text-[#451a03]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.title}
                  initial={reducedMotion ? false : { opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -5 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center justify-between gap-2"
                >
                  <span className="text-xs font-semibold">{current.title}</span>
                  <span className="rounded-md bg-[#451a03]/10 px-2 py-0.5 text-[10px] font-bold">
                    {current.badge}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Expanded White Frosted System Architecture Card */}
            <div className="flex flex-1 flex-col justify-between rounded-2xl bg-white p-4 text-[#18181b] shadow-md lg:p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#111827] lg:text-[13.5px]">
                    System Architecture
                  </p>
                  <span className="rounded-full bg-[#fff1e6] px-2 py-0.5 text-[10px] font-semibold text-[#d95a00]">
                    Active
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] leading-snug text-slate-500">
                  {current.detail}
                </p>
              </div>

              {/* Taller Animated Signal Bars */}
              <div
                className={`mt-4 flex items-end gap-1.5 ${
                  compact ? "h-10" : "h-16 lg:h-20"
                }`}
              >
                {[48, 72, 60, 88, 78, 96, 84, 90, 68].map((pct, i) => {
                  const scale = compact ? 0.34 : 0.68;
                  const lowScale = compact ? 0.22 : 0.42;
                  return (
                    <motion.span
                      key={i}
                      animate={
                        reducedMotion
                          ? { height: `${Math.round(pct * scale)}px` }
                          : {
                              height: [
                                `${Math.round(pct * lowScale)}px`,
                                `${Math.round(pct * scale)}px`,
                                `${Math.round(pct * lowScale)}px`,
                              ],
                            }
                      }
                      transition={{
                        duration: 1.8,
                        delay: i * 0.14,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="flex-1 rounded-t-md bg-gradient-to-t from-[#ff5a1f] to-[#ffa726]"
                    />
                  );
                })}
              </div>

              {!compact && (
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[10px] font-medium text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ff5a1f]" />
                    Cloud &amp; LAN Ready
                  </span>
                  <span className="font-semibold text-[#111827]">99.9% Uptime</span>
                </div>
              )}
            </div>
          </div>

          {/* Secondary Translucent Glass Rows */}
          <div className="space-y-2.5">
            <div className="rounded-xl border border-white/25 bg-white/15 px-3.5 py-3">
              <div className="flex items-center justify-between text-[11px] font-medium text-white">
                <span>Infrastructure Ready</span>
                <span>›</span>
              </div>
              <p className="mt-0.5 text-[10px] text-white/75">
                Cloud, Servers &amp; Business Email
              </p>
            </div>

            <div className="rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5">
              <div className="flex items-center justify-between text-[11px] text-white/90">
                <span>Remote &amp; Onsite Support</span>
                <span>›</span>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Tilted Gradient Card echoing ShowcaseSection */}
        <motion.div
          animate={reducedMotion ? undefined : { y: [0, -7, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
          style={{
            background: "linear-gradient(110deg, #9a4722 0%, #f57c00 60%, #ffa726 100%)",
          }}
          className="absolute -left-8 -bottom-4 -rotate-3 rounded-xl border border-white/30 px-3.5 py-2 text-white shadow-xl"
        >
          <p className="text-[11px] font-semibold">Cloud &amp; Mobile Ready</p>
        </motion.div>
      </motion.div>
    </div>
  );
}

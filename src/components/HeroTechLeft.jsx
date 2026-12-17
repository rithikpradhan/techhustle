"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const BUILD_MODULES = [
  { label: "Web Platform", tag: "Next.js", progress: "92%" },
  { label: "Custom CRM", tag: "API Ready", progress: "84%" },
  { label: "Cloud Sync", tag: "Active", progress: "96%" },
];

export default function HeroTechLeft({ pointerOffset, reducedMotion }) {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const id = setInterval(() => {
      setActiveIdx((i) => (i + 1) % BUILD_MODULES.length);
    }, 2600);
    return () => clearInterval(id);
  }, [reducedMotion]);

  const activeModule = BUILD_MODULES[activeIdx];

  return (
    <div
      className="relative flex h-[320px] w-[340px] items-center justify-center select-none lg:h-[360px] lg:w-[390px]"
      style={{ perspective: 1100 }}
    >
      {/* Subtle warm cream-gold glow behind hardware */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-64 w-64 rounded-full opacity-55 blur-3xl"
        style={{
          background: "radial-gradient(circle, #ffe3b3 0%, rgba(255,160,64,0) 72%)",
        }}
      />

      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                y: [0, -10, 0],
                rotateY: 16 + (pointerOffset?.x || 0) * 0.45,
                rotateX: 6 - (pointerOffset?.y || 0) * 0.35,
              }
        }
        transition={{
          y: { duration: 5.8, repeat: Infinity, ease: "easeInOut" },
          rotateY: { type: "spring", stiffness: 90, damping: 16 },
          rotateX: { type: "spring", stiffness: 90, damping: 16 },
        }}
        style={{
          transformStyle: "preserve-3d",
          transform: "rotateY(16deg) rotateX(6deg)",
        }}
        className="relative w-[290px] lg:w-[325px]"
      >
        {/* Laptop Lid / Bezel */}
        <div className="rounded-t-2xl border border-[#e6d6c7] bg-gradient-to-b from-white to-[#f6eadf] p-2 shadow-[0_28px_60px_-14px_rgba(140,80,40,0.2)] backdrop-blur-xl">
          {/* Top camera notch dot */}
          <div className="mb-1.5 flex items-center justify-center">
            <span className="h-1 w-1 rounded-full bg-slate-400/70" />
          </div>

          {/* Warm Frosted Glass Display */}
          <div className="overflow-hidden rounded-xl bg-gradient-to-br from-[#231915] via-[#3a2519] to-[#1a1310] p-3.5 text-white">
            {/* Window Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#ff7a45]" />
                <span className="h-2 w-2 rounded-full bg-[#fbbf24]" />
                <span className="h-2 w-2 rounded-full bg-[#fef3c7]/80" />
              </div>
              <span className="text-[9px] font-medium tracking-widest text-[#fbe6c2]/85 uppercase">
                Tech Hustle Studio
              </span>
            </div>

            {/* Animated Interactive Layout Preview */}
            <div className="mt-3 grid grid-cols-12 gap-2.5">
              {/* Mini Sidebar */}
              <div className="col-span-4 space-y-1.5 rounded-lg bg-white/8 p-2">
                {BUILD_MODULES.map((mod, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <div
                      key={mod.label}
                      className={`rounded-md px-2 py-1 text-[9px] font-medium transition ${
                        isActive
                          ? "bg-[#ff7a45] text-white"
                          : "bg-white/5 text-white/65"
                      }`}
                    >
                      {mod.label}
                    </div>
                  );
                })}
              </div>

              {/* Active Module Stage */}
              <div className="col-span-8 rounded-lg border border-white/10 bg-white/10 p-2.5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeModule.label}
                    initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold text-[#fbe6c2]">
                        {activeModule.label}
                      </span>
                      <span className="rounded-full bg-white/15 px-1.5 py-0.5 text-[8px] text-white">
                        {activeModule.tag}
                      </span>
                    </div>
                    <p className="mt-1 text-[9px] text-white/70">
                      Build pipeline synced
                    </p>
                    <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                      <motion.div
                        initial={{ width: "25%" }}
                        animate={{ width: activeModule.progress }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        className="h-full rounded-full bg-gradient-to-r from-[#ff7a45] to-[#ffbe73]"
                      />
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Animated Code Lines */}
                <div className="mt-2.5 space-y-1">
                  <motion.div
                    animate={reducedMotion ? undefined : { opacity: [0.45, 0.9, 0.45] }}
                    transition={{ duration: 2.2, repeat: Infinity }}
                    className="h-1.5 w-4/5 rounded-full bg-white/25"
                  />
                  <motion.div
                    animate={reducedMotion ? undefined : { opacity: [0.35, 0.75, 0.35] }}
                    transition={{ duration: 2.2, delay: 0.4, repeat: Infinity }}
                    className="h-1.5 w-3/5 rounded-full bg-[#ff9f43]/50"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sleek Brushed Aluminum Base Lip */}
        <div className="mx-auto h-3 w-[108%] -translate-x-[3.7%] rounded-b-xl border-t border-white/70 bg-gradient-to-b from-[#fff5eb] via-[#e7d6c6] to-[#c7b29e] shadow-lg">
          <div className="mx-auto h-1 w-14 rounded-b-md bg-[#b69f89]/60" />
        </div>

        {/* Floating Warm Frosted Pill Accent */}
        <motion.div
          animate={reducedMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-4 -top-5 rounded-xl border border-[#ead9ca] bg-white/95 px-3 py-1.5 text-[#18181b] shadow-[0_12px_28px_-6px_rgba(120,70,35,0.18)] backdrop-blur-md"
        >
          <p className="text-[10px] font-semibold">Custom Web &amp; Software</p>
        </motion.div>
      </motion.div>
    </div>
  );
}

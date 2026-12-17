"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import HeaderNav from "@/components/HeaderNav";
import HeroTechLeft from "@/components/HeroTechLeft";
import HeroTechRight from "@/components/HeroTechRight";
import { SITE_INFO } from "@/data/siteContent";

function CenterWatermarkEmblem() {
  return (
    <svg
      viewBox="0 0 600 600"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 opacity-[0.14] sm:h-[680px] sm:w-[680px]"
    >
      {/* Layered geometric tech petals / architectural shields echoing the reference emblem */}
      <path
        d="M300 58C395 148 430 278 395 430C362 470 332 496 300 520C268 496 238 470 205 430C170 278 205 148 300 58Z"
        stroke="white"
        strokeWidth="1.5"
        fill="white"
        fillOpacity="0.06"
      />
      <path
        d="M115 162C225 182 292 276 296 476C230 456 172 414 132 345C98 286 94 220 115 162Z"
        stroke="white"
        strokeWidth="1.3"
        fill="white"
        fillOpacity="0.04"
      />
      <path
        d="M485 162C375 182 308 276 304 476C370 456 428 414 468 345C502 286 506 220 485 162Z"
        stroke="white"
        strokeWidth="1.3"
        fill="white"
        fillOpacity="0.04"
      />
      <circle cx="300" cy="300" r="195" stroke="white" strokeWidth="0.9" strokeDasharray="4 8" />
      <circle cx="300" cy="300" r="126" stroke="white" strokeWidth="0.8" opacity="0.7" />
    </svg>
  );
}

export default function HeroSection({ onOpenEnquiry, onSelectService }) {
  const heroRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.25,
  });

  const leftDeviceX = useTransform(smoothScroll, [0, 1], [0, -56]);
  const leftDeviceY = useTransform(smoothScroll, [0, 1], [0, -88]);
  const rightDeviceX = useTransform(smoothScroll, [0, 1], [0, 56]);
  const rightDeviceY = useTransform(smoothScroll, [0, 1], [0, -118]);
  const centerY = useTransform(smoothScroll, [0, 1], [0, -56]);
  const centerScale = useTransform(smoothScroll, [0, 1], [1, 0.96]);
  const centerOpacity = useTransform(smoothScroll, [0, 0.85], [1, 0.2]);
  const emblemRotate = useTransform(smoothScroll, [0, 1], [0, 18]);
  const emblemScale = useTransform(smoothScroll, [0, 1], [1, 1.14]);

  const handlePointerMove = (e) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointerOffset({ x: nx * 14, y: ny * 10 });
  };

  return (
    <section
      ref={heroRef}
      id="top"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setPointerOffset({ x: 0, y: 0 })}
      className="relative flex min-h-[760px] lg:min-h-[820px] w-full flex-col justify-between overflow-hidden"
      style={{
        background:
          "radial-gradient(64% 58% at 50% 48%, #ffa726 0%, #f57c00 48%, #df5e00 84%, #c94e00 100%)",
      }}
    >
      {/* Left & Right radiant spotlight glows behind flanking tech visuals */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 h-[540px] w-[540px] -translate-y-1/2 rounded-full opacity-60 blur-3xl"
        style={{
          background: "radial-gradient(circle, #ffc65c 0%, rgba(255,140,26,0) 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-[540px] w-[540px] -translate-y-1/2 rounded-full opacity-60 blur-3xl"
        style={{
          background: "radial-gradient(circle, #ffc65c 0%, rgba(255,140,26,0) 70%)",
        }}
      />

      {/* Top Navigation */}
      <HeaderNav onOpenEnquiry={onOpenEnquiry} onSelectService={onSelectService} />

      {/* Center Subtle Tech Watermark (rotates & scales subtly on scroll) */}
      <motion.div
        aria-hidden="true"
        style={
          prefersReducedMotion
            ? undefined
            : { rotate: emblemRotate, scale: emblemScale }
        }
        className="pointer-events-none absolute inset-0"
      >
        <CenterWatermarkEmblem />
      </motion.div>

      {/* Main Hero Stage */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1520px] flex-1 items-center justify-center px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        {/* Left Flanking Live 3D Laptop Studio Showcase */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: -30, scale: 0.94 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          style={
            prefersReducedMotion
              ? undefined
              : { x: leftDeviceX, y: leftDeviceY }
          }
          className="pointer-events-none absolute -left-8 bottom-16 hidden md:block lg:left-2 xl:left-8"
        >
          <HeroTechLeft
            pointerOffset={pointerOffset}
            reducedMotion={Boolean(prefersReducedMotion)}
          />
        </motion.div>

        {/* Right Flanking Animated Frosted Mobile & Cloud Device */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: 30, scale: 0.94 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          style={
            prefersReducedMotion
              ? undefined
              : { x: rightDeviceX, y: rightDeviceY }
          }
          className="pointer-events-none absolute -right-8 bottom-24 hidden md:block lg:right-0 lg:bottom-28 xl:right-8"
        >
          <HeroTechRight
            pointerOffset={pointerOffset}
            reducedMotion={Boolean(prefersReducedMotion)}
          />
        </motion.div>

        {/* Centered Headline + Single CTA + Minimal Scroll Cue */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          style={
            prefersReducedMotion
              ? undefined
              : { y: centerY, scale: centerScale, opacity: centerOpacity }
          }
          className="relative z-20 mx-auto flex max-w-2xl flex-col items-center text-center"
        >

          <h1 className="text-[2.2rem] font-semibold leading-[1.08] tracking-[-0.025em] text-white drop-shadow-[0_6px_28px_rgba(140,48,0,0.28)] sm:text-[3.15rem] lg:text-[3.65rem]">
            {SITE_INFO.heroLines.map((line, idx) => (
              <span
                key={line}
                className={
                  idx === SITE_INFO.heroLines.length - 1
                    ? "relative mt-1 inline-block px-3 py-0.5 sm:whitespace-nowrap"
                    : "block sm:whitespace-nowrap"
                }
              >
                {idx === SITE_INFO.heroLines.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10 -skew-x-6 overflow-hidden rounded-xl"
                  >
                    <motion.span
                      initial={
                        prefersReducedMotion
                          ? false
                          : { scaleX: 0, opacity: 0.35 }
                      }
                      animate={{ scaleX: 1, opacity: 1 }}
                      transition={{
                        duration: 0.78,
                        delay: 0.25,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{ transformOrigin: "0% 50%" }}
                      className="relative block h-full w-full overflow-hidden rounded-xl border-l-[3px] border-[#fbe6c2] bg-gradient-to-r from-white/24 via-white/12 to-transparent"
                    >
                      {!prefersReducedMotion && (
                        <motion.span
                          initial={{ x: "-130%" }}
                          animate={{ x: ["-130%", "230%", "230%"] }}
                          transition={{
                            duration: 3.4,
                            delay: 0.95,
                            repeat: Infinity,
                            repeatDelay: 2.6,
                            ease: "easeInOut",
                          }}
                          className="absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent"
                        />
                      )}
                    </motion.span>
                  </span>
                )}
                {line}
              </span>
            ))}
          </h1>

          {/* Single Clean Rounded Pill CTA (ordered below phone preview on mobile, below heading on desktop) */}
          <div className="order-3 mt-4 mb-12 md:order-2 md:mt-8 md:mb-0">
            <Link
              href="/services"
              className="group inline-flex items-center gap-3 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#d95a00] shadow-[0_16px_38px_rgba(92,32,0,0.24)] transition hover:-translate-y-0.5 hover:bg-[#fbe6c2]"
            >
              <span>Explore Services</span>
              <span
                aria-hidden="true"
                className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#ff5a1f]/12 text-[#ff5a1f] transition-transform duration-200 group-hover:translate-x-0.5"
              >
                →
              </span>
            </Link>
          </div>

          {/* Mobile compact animated device preview */}
          <div className="pointer-events-none order-2 mt-10 mb-8 flex w-full justify-center md:hidden">
            <HeroTechRight
              pointerOffset={{ x: 0, y: 0 }}
              reducedMotion={Boolean(prefersReducedMotion)}
              compact
            />
          </div>
        </motion.div>
      </div>

      {/* Soft ethereal bottom mist transition into the warm cream statement band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 sm:h-40"
        style={{
          background:
            "linear-gradient(to bottom, rgba(247,239,229,0) 0%, rgba(247,239,229,0.55) 60%, #f7efe5 100%)",
        }}
      />
    </section>
  );
}

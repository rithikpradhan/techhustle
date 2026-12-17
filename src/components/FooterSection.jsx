"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { SITE_INFO } from "@/data/siteContent";

const STATIC_MASK_PATH = "M0,0 L1440,0 L1440,98 Q720,-8 0,98 Z";
const STATIC_CURVE_PATH = "M0,98 Q720,-8 1440,98";

function FooterLogoMark() {
  return (
    <a
      href="#top"
      aria-label={SITE_INFO.name}
      className="inline-flex items-center justify-center overflow-hidden rounded-full bg-white px-5 py-2.5 shadow-[0_6px_18px_rgba(120,45,0,0.18)] transition hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-6 sm:py-3"
    >
      <Image
        src={SITE_INFO.logoPath}
        alt={SITE_INFO.name}
        width={420}
        height={230}
        className="h-11 w-auto object-contain select-none sm:h-12 lg:h-14"
      />
    </a>
  );
}

function GiantScanlineWordmark({
  letterSpacing,
  prefersReducedMotion,
  onStartProject,
}) {
  const svgRef = useRef(null);
  const pointerX = useMotionValue(720);
  const pointerY = useMotionValue(125);
  const spotVisible = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 260, damping: 28, mass: 0.3 });
  const smoothY = useSpring(pointerY, { stiffness: 260, damping: 28, mass: 0.3 });
  const smoothSpot = useSpring(spotVisible, { stiffness: 200, damping: 24 });

  const handlePointerMove = (e) => {
    if (prefersReducedMotion || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX.set(((e.clientX - rect.left) / rect.width) * 1440);
    pointerY.set(((e.clientY - rect.top) / rect.height) * 250);
    spotVisible.set(1);
  };

  const wordmarkStyle = {
    fontFamily: "var(--font-nohemi), Nohemi, sans-serif",
    fontWeight: 700,
    fontSize: "238px",
    letterSpacing: prefersReducedMotion ? "-0.045em" : letterSpacing,
  };

  return (
    <button
      type="button"
      onClick={() => onStartProject?.("Start a Project")}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => spotVisible.set(0)}
      aria-label="Tech Hustle — Start a project"
      className="group relative block w-full cursor-pointer overflow-hidden rounded-2xl pt-10 text-left select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 sm:pt-14"
    >
      {/* Subtle floating client call-to-action pill revealed on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-3 z-10 inline-flex -translate-x-1/2 translate-y-1 items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-3.5 py-1 text-[11px] font-medium tracking-wide text-white opacity-0 shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:top-4"
      >
        <span>Have a project in mind? Let&apos;s build together</span>
        <span className="text-[#fbe6c2]">↗</span>
      </span>

      <svg
        ref={svgRef}
        viewBox="0 0 1440 250"
        preserveAspectRatio="xMidYMax meet"
        aria-hidden="true"
        className="block h-auto w-full"
      >
        <defs>
          {/* Horizontal scanlines progressively thinning toward the bottom */}
          <mask id="ths-scanline-mask">
            <rect x="0" y="0" width="1440" height="118" fill="white" />
            {Array.from({ length: 22 }).map((_, idx) => {
              const y = 120 + idx * 6;
              const barHeight = Math.max(0.7, 4.6 - idx * 0.19);
              return (
                <rect
                  key={y}
                  x="0"
                  y={y}
                  width="1440"
                  height={barHeight}
                  fill="white"
                />
              );
            })}
          </mask>

          {/* Soft periodic diagonal light sweep across the letters */}
          <linearGradient
            id="ths-ambient-sweep"
            gradientUnits="userSpaceOnUse"
            x1="-500"
            y1="0"
            x2="0"
            y2="180"
          >
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0)" />
            <stop offset="50%" stopColor="rgba(255, 248, 232, 0.44)" />
            <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
            {!prefersReducedMotion && (
              <>
                <animate
                  attributeName="x1"
                  values="-650; 1550; 1550"
                  keyTimes="0; 0.62; 1"
                  dur="5.2s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="x2"
                  values="-150; 2050; 2050"
                  keyTimes="0; 0.62; 1"
                  dur="5.2s"
                  repeatCount="indefinite"
                />
              </>
            )}
          </linearGradient>

          {/* Radial falloff for interactive cursor spotlight */}
          <radialGradient id="ths-cursor-falloff">
            <stop offset="0%" stopColor="white" stopOpacity="0.92" />
            <stop offset="48%" stopColor="white" stopOpacity="0.45" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>

          <mask
            id="ths-cursor-mask"
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="1440"
            height="250"
          >
            <rect x="0" y="0" width="1440" height="250" fill="black" />
            <motion.circle
              cx={smoothX}
              cy={smoothY}
              r="240"
              fill="url(#ths-cursor-falloff)"
              style={{ opacity: smoothSpot }}
            />
          </mask>
        </defs>

        <g mask="url(#ths-scanline-mask)">
          {/* Base architectural scanline wordmark */}
          <motion.text
            x="50%"
            y="218"
            textAnchor="middle"
            fill="rgba(255, 255, 255, 0.21)"
            style={wordmarkStyle}
          >
            Tech Hustle
          </motion.text>

          {/* Travelling warm light shimmer inside the wordmark */}
          <motion.text
            x="50%"
            y="218"
            textAnchor="middle"
            fill="url(#ths-ambient-sweep)"
            style={wordmarkStyle}
          >
            Tech Hustle
          </motion.text>

          {/* Cursor-tracked glowing highlight revealing crisp illuminated edges */}
          {!prefersReducedMotion && (
            <g mask="url(#ths-cursor-mask)">
              <motion.text
                x="50%"
                y="218"
                textAnchor="middle"
                fill="rgba(255, 252, 245, 0.88)"
                stroke="rgba(255, 255, 255, 0.65)"
                strokeWidth="1.25"
                style={wordmarkStyle}
              >
                Tech Hustle
              </motion.text>
            </g>
          )}
        </g>
      </svg>
    </button>
  );
}

export default function FooterSection({ onOpenEnquiry }) {
  const footerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  // Buttery Lenis-like momentum spring across the full footer scroll
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    mass: 0.55,
  });

  // Clean symmetrical arch morph: flat horizon (108) -> signature arch (98 / -8)
  const maskPath = useTransform(smoothProgress, (p) => {
    const t = Math.min(Math.max(p, 0), 1);
    const eased = 1 - Math.pow(1 - t, 2);
    const edgeY = 108 - eased * 10;
    const ctrlY = 108 - eased * 116;
    return `M0,0 L1440,0 L1440,${edgeY.toFixed(1)} Q720,${ctrlY.toFixed(1)} 0,${edgeY.toFixed(1)} Z`;
  });

  const rimCurvePath = useTransform(smoothProgress, (p) => {
    const t = Math.min(Math.max(p, 0), 1);
    const eased = 1 - Math.pow(1 - t, 2);
    const edgeY = 108 - eased * 10;
    const ctrlY = 108 - eased * 116;
    return `M0,${edgeY.toFixed(1)} Q720,${ctrlY.toFixed(1)} 1440,${edgeY.toFixed(1)}`;
  });

  // Curtain uncover effect: footer interior glides out from behind the curved cream mask
  const contentY = useTransform(smoothProgress, [0, 1], [-72, 0]);
  const contentScale = useTransform(smoothProgress, [0, 1], [0.96, 1]);
  const contentOpacity = useTransform(smoothProgress, [0.05, 0.75], [0.25, 1], {
    clamp: true,
  });

  // Deeper parallax + expanding tracking for the monumental scanline wordmark
  const wordmarkY = useTransform(smoothProgress, [0, 1], [44, 0]);
  const wordmarkOpacity = useTransform(smoothProgress, [0.15, 0.95], [0.35, 1], {
    clamp: true,
  });
  const wordmarkTracking = useTransform(
    smoothProgress,
    [0, 1],
    ["-0.075em", "-0.045em"]
  );

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="relative overflow-hidden pt-28 pb-7 text-white sm:pt-36"
      style={{
        background:
          "radial-gradient(82% 105% at 50% 88%, #ffa726 0%, #f57c00 45%, #dd5b00 84%, #c64b00 100%)",
      }}
    >
      {/* Clean single curved arch transitioning from #f7efe5 cream, morphing smoothly on scroll */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 w-full leading-none"
      >
        <svg
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          className="block h-14 w-full sm:h-20 lg:h-24"
        >
          <motion.path
            d={prefersReducedMotion ? STATIC_MASK_PATH : maskPath}
            fill="#f7efe5"
          />
          <motion.path
            d={prefersReducedMotion ? STATIC_CURVE_PATH : rimCurvePath}
            fill="none"
            stroke="rgba(255, 255, 255, 0.35)"
            strokeWidth="2"
          />
        </svg>
      </div>

      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { y: contentY, scale: contentScale, opacity: contentOpacity }
        }
        className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12"
      >
        {/* Top Row: Left Brand + Global Tag | Right 5 Structured Columns */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Brand Block */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-4">
            <div>
              <FooterLogoMark />
              <p className="mt-3 max-w-xs text-xs leading-relaxed text-white/80">
                {SITE_INFO.tagline}
              </p>
            </div>

            <div className="flex items-center gap-2.5 text-xs font-medium text-white/90">
              <span
                aria-hidden="true"
                className="inline-flex h-4 w-6 items-center justify-center rounded-[3px] border border-white/40 bg-white/15 text-[9px] font-bold tracking-wider text-white"
              >
                HQ
              </span>
              <span>Digital Studio</span>
              <span className="text-white/70" aria-hidden="true">
                ↗
              </span>
              <span>Worldwide</span>
            </div>
          </div>

          {/* Right 5 Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-5">
            {/* Col 1: Services */}
            <div>
              <p className="text-xs font-medium text-white/65">Services</p>
              <ul className="mt-3.5 space-y-2.5 text-[13px] font-medium text-white">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry?.("IT & Web Services")}
                    className="inline-flex items-center gap-1.5 text-left transition hover:text-[#fbe6c2]"
                  >
                    <span>Web Studio</span>
                    <span className="rounded border border-white/25 bg-white/15 px-1.5 py-0.5 text-[9px] font-semibold tracking-wider text-white/95 uppercase">
                      Web
                    </span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry?.("Custom Software / Web Application")}
                    className="text-left transition hover:text-[#fbe6c2]"
                  >
                    Custom Apps
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry?.("Mobile App Development")}
                    className="text-left transition hover:text-[#fbe6c2]"
                  >
                    Mobile Apps
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry?.("Networking & Infrastructure")}
                    className="inline-flex items-center gap-1.5 text-left transition hover:text-[#fbe6c2]"
                  >
                    <span>Cloud Ops</span>
                    <span className="rounded border border-white/25 bg-white/15 px-1.5 py-0.5 text-[9px] font-semibold tracking-wider text-white/95 uppercase">
                      Infra
                    </span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 2: For Business */}
            <div>
              <p className="text-xs font-medium text-white/65">For business</p>
              <ul className="mt-3.5 space-y-2.5 text-[13px] font-medium text-white">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry?.("CRM / ERP Solution")}
                    className="text-left transition hover:text-[#fbe6c2]"
                  >
                    CRM &amp; ERP
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry?.("Learning Management Systems")}
                    className="text-left transition hover:text-[#fbe6c2]"
                  >
                    LMS Platforms
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry?.("Email & Business Solutions")}
                    className="text-left transition hover:text-[#fbe6c2]"
                  >
                    Google Workspace
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 3: Explore */}
            <div>
              <p className="text-xs font-medium text-white/65">Explore</p>
              <ul className="mt-3.5 space-y-2.5 text-[13px] font-medium text-white">
                <li>
                  <Link href="/" className="transition hover:text-[#fbe6c2]">
                    Overview
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="transition hover:text-[#fbe6c2]">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/#about" className="transition hover:text-[#fbe6c2]">
                    Use Cases
                  </Link>
                </li>
                <li>
                  <Link href="/#team" className="transition hover:text-[#fbe6c2]">
                    Team
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 4: Contact */}
            <div>
              <p className="text-xs font-medium text-white/65">Contact</p>
              <ul className="mt-3.5 space-y-2.5 text-[13px] font-medium text-white">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry?.("Website Development")}
                    className="inline-flex items-center gap-2 text-left transition hover:text-[#fbe6c2]"
                  >
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <rect x="2" y="3.5" width="12" height="9" rx="2" stroke="currentColor" strokeWidth="1.4" />
                      <path d="M2.5 5L8 8.5L13.5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                    </svg>
                    <span>Enquiry</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry?.("Technical Support")}
                    className="inline-flex items-center gap-2 text-left transition hover:text-[#fbe6c2]"
                  >
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.4" />
                      <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                    <span>Support</span>
                  </button>
                </li>
                <li>
                  <a
                    href={SITE_INFO.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition hover:text-[#fbe6c2]"
                  >
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.4" />
                      <path d="M2.8 8H13.2M8 2.5C9.7 4.4 9.7 11.6 8 13.5M8 2.5C6.3 4.4 6.3 11.6 8 13.5" stroke="currentColor" strokeWidth="1.2" />
                    </svg>
                    <span>Website</span>
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry?.("Digital Marketing")}
                    className="inline-flex items-center gap-2 text-left transition hover:text-[#fbe6c2]"
                  >
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3 11.5L7 7.5L9.5 10L13 5.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>Growth</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 5: Start Project */}
            <div>
              <p className="text-xs font-medium text-white/65">Start Project</p>
              <ul className="mt-3.5 space-y-2.5 text-[13px] font-medium text-white">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry?.()}
                    className="inline-flex items-center gap-2 text-left transition hover:text-[#fbe6c2]"
                  >
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M8 2L9.5 6.5L14 8L9.5 9.5L8 14L6.5 9.5L2 8L6.5 6.5L8 2Z"
                        stroke="currentColor"
                        strokeWidth="1.3"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>Get Started</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Monumental Full-Width Interactive Scanline Brand Wordmark */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { y: wordmarkY, opacity: wordmarkOpacity }
          }
        >
          <GiantScanlineWordmark
            letterSpacing={wordmarkTracking}
            prefersReducedMotion={prefersReducedMotion}
            onStartProject={onOpenEnquiry}
          />
        </motion.div>

        {/* Bottom Micro Legal Row */}
        <div className="mt-4 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-5 text-[11px] text-white/75 sm:flex-row">
          <p>© 2026 {SITE_INFO.name} · {SITE_INFO.tagline}</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenEnquiry?.()}
              className="transition hover:text-white"
            >
              Consultation
            </button>
            <a href="#top" className="transition hover:text-white">
              Back to Top ↑
            </a>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}

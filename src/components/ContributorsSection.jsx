"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const TEAM_DISCIPLINES = [
  {
    title: "Web & Custom Apps",
    role: "Full-Stack Engineering",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=85",
    alt: "Full-stack software engineer working with laptop",
    ringBg: "bg-[#f4a261]/25",
  },
  {
    title: "Cloud & Infrastructure",
    role: "Systems & Security",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=85",
    alt: "Cloud systems and infrastructure specialist portrait",
    ringBg: "bg-[#e9d5c0]",
  },
  {
    title: "UI/UX & Digital Growth",
    role: "Product & Strategy",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=85",
    alt: "Product designer and digital strategist portrait",
    ringBg: "bg-[#f8d7b8]",
  },
];

function CreamPetalWatermark() {
  return (
    <svg
      viewBox="0 0 600 600"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 sm:h-[620px] sm:w-[620px]"
    >
      <path
        d="M300 72C388 158 422 280 388 424C358 462 330 486 300 508C270 486 242 462 212 424C178 280 212 158 300 72Z"
        stroke="rgba(24, 24, 27, 0.055)"
        strokeWidth="1.2"
      />
      <path
        d="M126 172C228 190 292 278 296 468C234 448 180 408 142 342C110 286 106 226 126 172Z"
        stroke="rgba(24, 24, 27, 0.045)"
        strokeWidth="1.1"
      />
      <path
        d="M474 172C372 190 308 278 304 468C366 448 420 408 458 342C490 286 494 226 474 172Z"
        stroke="rgba(24, 24, 27, 0.045)"
        strokeWidth="1.1"
      />
    </svg>
  );
}

export default function ContributorsSection({ onSelectDiscipline }) {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.25,
  });

  const petalRotate = useTransform(smoothScroll, [0, 1], [-8, 10]);
  const petalScale = useTransform(smoothScroll, [0, 0.55, 1], [0.88, 1.05, 1.12]);

  const titleY = useTransform(smoothScroll, [0.05, 0.55], [32, -8]);
  const titleOpacity = useTransform(smoothScroll, [0.05, 0.42], [0.25, 1]);
  const titleBlur = useTransform(
    smoothScroll,
    [0.05, 0.4],
    ["blur(4px)", "blur(0px)"]
  );

  // Symmetrical arch spread across the 3 circular portraits
  const leftX = useTransform(smoothScroll, [0.05, 0.52], [-34, 0]);
  const leftY = useTransform(smoothScroll, [0.05, 0.85], [42, -10]);
  const leftScale = useTransform(smoothScroll, [0.05, 0.52], [0.88, 1]);

  const centerY = useTransform(smoothScroll, [0.05, 0.85], [64, -24]);
  const centerScale = useTransform(smoothScroll, [0.05, 0.55], [0.88, 1.04]);

  const rightX = useTransform(smoothScroll, [0.05, 0.52], [34, 0]);
  const rightY = useTransform(smoothScroll, [0.05, 0.85], [42, -10]);
  const rightScale = useTransform(smoothScroll, [0.05, 0.52], [0.88, 1]);

  const portraitMotionStyles = [
    { x: leftX, y: leftY, scale: leftScale },
    { y: centerY, scale: centerScale },
    { x: rightX, y: rightY, scale: rightScale },
  ];

  return (
    <section
      id="team"
      ref={sectionRef}
      aria-label="Engineering and strategy disciplines"
      className="relative overflow-hidden bg-[#f7efe5] px-5 py-20 text-[#141414] sm:px-8 sm:py-28"
    >
      <motion.div
        aria-hidden="true"
        style={
          prefersReducedMotion
            ? undefined
            : { rotate: petalRotate, scale: petalScale }
        }
        className="pointer-events-none absolute inset-0"
      >
        <CreamPetalWatermark />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.h2
          style={
            prefersReducedMotion
              ? undefined
              : { y: titleY, opacity: titleOpacity, filter: titleBlur }
          }
          className="mx-auto max-w-2xl text-center text-[1.95rem] font-medium leading-[1.15] tracking-[-0.025em] text-[#111827] sm:text-[2.65rem] lg:text-[2.95rem]"
        >
          Built with dedicated
          <br />
          engineers, designers,
          <br />
          and problem solvers.
        </motion.h2>

        <div className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-8 lg:mt-16 lg:gap-12">
          {TEAM_DISCIPLINES.map((item, idx) => (
            <motion.div
              key={item.title}
              style={prefersReducedMotion ? undefined : portraitMotionStyles[idx]}
              className="flex justify-center"
            >
              <motion.button
                type="button"
                onClick={() => onSelectDiscipline?.(item.title)}
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group flex flex-col items-center text-center focus:outline-none"
              >
                <div className="relative">
                  {/* Subtle warm orbital accent ring on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-2 rounded-full border border-dashed border-[#ff5a1f]/0 transition duration-500 group-hover:rotate-45 group-hover:border-[#ff5a1f]/45"
                  />

                  <div
                    className={`relative h-44 w-44 overflow-hidden rounded-full ${item.ringBg} shadow-sm transition duration-300 group-hover:scale-[1.03] group-hover:shadow-xl sm:h-48 sm:w-48 lg:h-52 lg:w-52`}
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      width={800}
                      height={1000}
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>

                <h3 className="mt-5 text-[15px] font-medium text-[#111827] transition group-hover:text-[#e85d04] sm:text-base">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-xs text-[#78716c]">{item.role}</p>
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

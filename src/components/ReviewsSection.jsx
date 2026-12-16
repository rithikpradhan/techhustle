"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/**
 * Sample testimonial cards matching the visual layout.
 * Replace with verified Tech Hustle Solutions client quotes when supplied.
 */
const SAMPLE_REVIEWS = [
  {
    id: "crm-workflow",
    quote:
      "Tech Hustle Solutions streamlined our entire lead intake and CRM workflow. Having our custom web portal, automated follow-ups, and reporting in one dependable place saves our team hours every week.",
    author: "Operations Lead (Sample)",
    meta: "CRM & Web Platforms",
    avatar:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "lms-portal",
    quote:
      "From planning and UI/UX to deployment, their team built an intuitive learning and examination portal our students actually enjoy using. Support requests are handled quickly and without friction.",
    author: "Program Director (Sample)",
    meta: "LMS & Assessment Portal",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "infra-support",
    quote:
      "We wanted one reliable technology partner for Google Workspace, office Wi-Fi, and ongoing hardware maintenance. Everything from LAN setup to backups runs smoothly and transparently.",
    author: "IT Coordinator (Sample)",
    meta: "Networking & IT Support",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "mobile-platform",
    quote:
      "Their mobile app engineering and API integration connected our field team directly to our inventory system in real time. Clear communication and steady delivery from kickoff to launch.",
    author: "Product Manager (Sample)",
    meta: "Mobile & Inventory Systems",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "growth-seo",
    quote:
      "Rebuilding our business website alongside technical SEO and lead qualification workflows gave us a measurable lift in qualified enquiries—and a platform that is effortless to update.",
    author: "Growth Lead (Sample)",
    meta: "Web & Digital Growth",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
  },
];

function getSignedOffset(index, activeIndex, total) {
  const half = Math.floor(total / 2);
  return ((index - activeIndex + total + half) % total) - half;
}

const SLOT_VARIANTS = {
  "-2": { x: "-205%", y: 44, rotate: -6, scale: 0.9, opacity: 0, zIndex: 1 },
  "-1": { x: "-105%", y: 20, rotate: -3, scale: 0.97, opacity: 0.96, zIndex: 5 },
  0: { x: "0%", y: -8, rotate: 0, scale: 1.02, opacity: 1, zIndex: 10 },
  1: { x: "105%", y: 20, rotate: 3, scale: 0.97, opacity: 0.96, zIndex: 5 },
  2: { x: "205%", y: 44, rotate: 6, scale: 0.9, opacity: 0, zIndex: 1 },
};

function ReviewCardContent({ review }) {
  return (
    <>
      <div>
        <span
          aria-hidden="true"
          className="block font-serif text-5xl leading-none text-[#efe9e2] select-none"
        >
          &ldquo;
        </span>
        <p className="mt-2 text-[13px] leading-[1.68] text-[#27272a] sm:text-sm">
          {review.quote}
        </p>
      </div>

      <div className="mt-7 flex items-center gap-3.5">
        <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-[#f7efe5]">
          <Image
            src={review.avatar}
            alt={review.author}
            width={120}
            height={120}
            className="h-full w-full object-cover object-top"
          />
        </div>
        <div>
          <p className="text-xs font-semibold text-[#141414] sm:text-[13px]">
            {review.author}
          </p>
          <p className="text-[11px] text-[#78716c]">{review.meta}</p>
        </div>
      </div>
    </>
  );
}

export default function ReviewsSection() {
  const [[centerIdx, prevIdx], setIndices] = useState([1, 1]);
  const [direction, setDirection] = useState(1);
  const prefersReducedMotion = useReducedMotion();
  const total = SAMPLE_REVIEWS.length;

  const stepBy = (delta) => {
    setDirection(delta >= 0 ? 1 : -1);
    setIndices(([curr]) => [(curr + delta + total) % total, curr]);
  };

  const jumpTo = (targetIdx) => {
    if (targetIdx === centerIdx) return;
    const signed = getSignedOffset(targetIdx, centerIdx, total);
    setDirection(signed >= 0 ? 1 : -1);
    setIndices(([curr]) => [targetIdx, curr]);
  };

  const activeReview = SAMPLE_REVIEWS[centerIdx];

  return (
    <section
      aria-label="Client feedback preview"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#fcf9f6] to-[#f7efe5] px-5 pt-20 pb-16 text-[#141414] sm:px-8 sm:pt-28 sm:pb-24"
    >
      {/* Subtle warm radial glow behind center card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[60%] h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255,180,107,0.45) 0%, rgba(255,180,107,0) 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Top Row: Heading & Copy Left | Arrow Pills Right */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <h2 className="text-[1.95rem] font-medium leading-[1.15] tracking-[-0.025em] text-[#141414] sm:text-[2.6rem] lg:text-[2.85rem]">
              Technology made effortless
              <br />
              hear it straight from our partners
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#78716c] sm:text-[15px]">
              From business websites and custom software to office networks and
              ongoing support—explore how teams put our solutions to work.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-end">
            <button
              type="button"
              onClick={() => stepBy(-1)}
              aria-label="Previous review"
              className="inline-flex h-11 w-14 items-center justify-center rounded-full bg-[#f5ebe0] text-lg font-medium text-[#ff5a1f] transition hover:bg-[#ecdac6] active:scale-95"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => stepBy(1)}
              aria-label="Next review"
              className="inline-flex h-11 w-14 items-center justify-center rounded-full bg-[#ff5a1f] text-lg font-medium text-white shadow-[0_10px_24px_rgba(255,90,31,0.32)] transition hover:bg-[#e84e16] active:scale-95"
            >
              →
            </button>
          </div>
        </div>

        {/* Desktop: Smooth One-Card-At-A-Time Sliding Arched Stage */}
        <div className="relative mt-16 hidden h-[360px] items-center justify-center lg:flex">
          {SAMPLE_REVIEWS.map((review, idx) => {
            const offset = getSignedOffset(idx, centerIdx, total);
            const prevOffset = getSignedOffset(idx, prevIdx, total);
            const isWrapping = Math.abs(offset - prevOffset) > 2;
            const slotStyle = SLOT_VARIANTS[String(offset)] || SLOT_VARIANTS["2"];
            const isCenter = offset === 0;
            const isVisible = Math.abs(offset) <= 1;

            return (
              <motion.article
                key={review.id}
                onClick={() => !isCenter && isVisible && jumpTo(idx)}
                animate={slotStyle}
                transition={
                  prefersReducedMotion || isWrapping
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 250, damping: 26 }
                }
                style={{ pointerEvents: isVisible ? "auto" : "none" }}
                className={`absolute flex min-h-[305px] w-[355px] flex-col justify-between rounded-[26px] border border-[#efe8e1] bg-white p-8 ${
                  isCenter
                    ? "shadow-[0_26px_60px_-14px_rgba(20,20,20,0.14)]"
                    : "cursor-pointer shadow-[0_18px_40px_-14px_rgba(20,20,20,0.08)]"
                }`}
              >
                <ReviewCardContent review={review} />
              </motion.article>
            );
          })}
        </div>

        {/* Mobile / Tablet: Single Card Slide */}
        <div className="mt-12 lg:hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={activeReview.id}
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, x: direction * 28 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, x: direction * -28 }
              }
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="flex min-h-[280px] flex-col justify-between rounded-[26px] border border-[#efe8e1] bg-white p-7 shadow-[0_22px_50px_-14px_rgba(20,20,20,0.12)]"
            >
              <ReviewCardContent review={activeReview} />
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Dots + subtle sample layout notice */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <div className="flex items-center gap-1.5">
            {SAMPLE_REVIEWS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`View review ${idx + 1}`}
                onClick={() => jumpTo(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx === centerIdx
                    ? "w-6 bg-[#ff5a1f]"
                    : "w-1.5 bg-[#d9cfc5] hover:bg-[#b8aca0]"
                }`}
              />
            ))}
          </div>
          <p className="text-[11px] text-[#847770]">
            Sample testimonial layout — ready for verified client quotes.
          </p>
        </div>
      </div>
    </section>
  );
}

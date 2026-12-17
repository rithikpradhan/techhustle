"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import EnquiryModal from "@/components/EnquiryModal";
import FooterSection from "@/components/FooterSection";
import HeaderNav from "@/components/HeaderNav";
import ServiceDeckCards from "@/components/ServiceDeckCards";

export default function ServicesPageApp() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryTopic, setEnquiryTopic] = useState("");
  const [modalKey, setModalKey] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const openEnquiry = (topic = "") => {
    setEnquiryTopic(topic);
    setModalKey((k) => k + 1);
    setEnquiryOpen(true);
  };

  return (
    <main className="min-h-screen w-full bg-white text-[#141414]">
      <HeaderNav
        lightHero
        onOpenEnquiry={() => openEnquiry()}
        onSelectService={(title) => openEnquiry(title)}
      />

      {/* Hero Section matching Contributors #f7efe5 cream & reduced-opacity orange linear gradient */}
      <section
        className="relative overflow-hidden bg-[#f7efe5] pt-32 pb-12 text-[#0b132b] sm:pt-36 sm:pb-16 lg:pt-40"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(255, 90, 31, 0.16) 0%, rgba(245, 124, 0, 0.09) 34%, rgba(247, 239, 229, 0.94) 68%, #ffffff 100%)",
        }}
      >
        {/* Soft translucent orange glow orbs matching orange theme */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/4 h-[460px] w-[460px] rounded-full opacity-45 blur-3xl"
          style={{
            background: "radial-gradient(circle, rgba(255,120,40,0.28) 0%, rgba(255,140,26,0) 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/3 h-[480px] w-[480px] rounded-full opacity-45 blur-3xl"
          style={{
            background: "radial-gradient(circle, rgba(245,124,0,0.26) 0%, rgba(255,140,26,0) 70%)",
          }}
        />

        {/* Subtle geometric petal emblem echoing ContributorsSection */}
        <svg
          viewBox="0 0 600 600"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-8 h-[520px] w-[520px] sm:right-6 sm:h-[600px] sm:w-[600px]"
        >
          <path
            d="M300 72C388 158 422 280 388 424C358 462 330 486 300 508C270 486 242 462 212 424C178 280 212 158 300 72Z"
            stroke="rgba(255, 90, 31, 0.09)"
            strokeWidth="1.3"
          />
          <path
            d="M126 172C228 190 292 278 296 468C234 448 180 408 142 342C110 286 106 226 126 172Z"
            stroke="rgba(24, 24, 27, 0.05)"
            strokeWidth="1.1"
          />
          <path
            d="M474 172C372 190 308 278 304 468C366 448 420 408 458 342C490 286 494 226 474 172Z"
            stroke="rgba(24, 24, 27, 0.05)"
            strokeWidth="1.1"
          />
        </svg>

        {/* Smooth bottom transition into pure white ServiceDeckCards stage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-28 bg-gradient-to-b from-transparent via-white/80 to-white sm:h-40"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="max-w-3xl text-left"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#ff5a1f] sm:text-xs">
              Website Design <span className="mx-1.5 text-[#a8a29e]">|</span> IT Support{" "}
              <span className="mx-1.5 text-[#a8a29e]">|</span> Custom Software
            </p>

            <h1 className="mt-4 text-[2.15rem] font-semibold leading-[1.08] tracking-[-0.025em] text-[#0b132b] sm:text-5xl lg:text-[3.4rem]">
              Dedicated Tech Team For All
              <br />
              Your Digital &amp; IT Needs
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#57534e] sm:text-base">
              Full-service web design, custom software, and IT infrastructure
              studio crafting dependable solutions. Partner with our specialists
              for websites, business apps, cloud setup, and ongoing care.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => openEnquiry("Service Enquiry")}
                className="group inline-flex items-center gap-3 rounded-full bg-[#ff5a1f] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_32px_rgba(255,90,31,0.28)] transition hover:-translate-y-0.5 hover:bg-[#e84e16]"
              >
                <span>Hire Us</span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-white transition-transform duration-200 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById("services-deck")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#e5ddd6] bg-white px-6 py-3.5 text-sm font-semibold text-[#0b132b] shadow-sm transition hover:-translate-y-0.5 hover:border-[#ff5a1f]/45 hover:bg-[#fffaf5]"
              >
                <span>Explore Capabilities</span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="text-[#ff5a1f]"
                >
                  <path
                    d="M8 3.2V12.5M8 12.5L4 8.5M8 12.5L12 8.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </motion.div>

          {/* Clean Warm-Framed Showcase Image Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
            className="mt-10 rounded-[28px] border border-[#e8dfd5] bg-white/85 p-2 shadow-[0_28px_65px_-16px_rgba(20,20,20,0.14)] backdrop-blur-md sm:mt-12 sm:rounded-[34px] sm:p-2.5"
          >
            <div className="overflow-hidden rounded-[20px] bg-[#141414] sm:rounded-[24px]">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=85"
                alt="Tech Hustle Solutions team collaborating around laptops in the studio"
                width={1600}
                height={900}
                priority
                className="aspect-[16/9] w-full object-cover sm:aspect-[21/10]"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Overlapping Right-to-Left Scrolling Service Cards */}
      <div id="services-deck">
        <ServiceDeckCards onOpenEnquiry={(topic) => openEnquiry(topic)} />
      </div>

      {/* Smooth Cream Transition Strip into FooterSection's Curved Arch */}
      <div className="h-16 bg-gradient-to-b from-white to-[#f7efe5]" aria-hidden="true" />

      <FooterSection onOpenEnquiry={(topic) => openEnquiry(topic)} />

      <EnquiryModal
        key={modalKey}
        isOpen={enquiryOpen}
        initialTopic={enquiryTopic}
        onClose={() => setEnquiryOpen(false)}
      />
    </main>
  );
}


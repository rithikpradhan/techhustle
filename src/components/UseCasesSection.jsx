"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SERVICE_PILLARS } from "@/data/siteContent";

function HexBadge({ children, isActive }) {
  return (
    <span className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center">
      <svg
        viewBox="0 0 40 40"
        className={`h-10 w-10 transition-colors duration-200 ${
          isActive
            ? "text-[#ff5a1f]/20"
            : "text-[#ebe3dc] group-hover:text-[#ff5a1f]/15"
        }`}
        aria-hidden="true"
      >
        <path
          d="M20 2.5L34.5 10.8C35.4 11.3 36 12.3 36 13.4V26.6C36 27.7 35.4 28.7 34.5 29.2L20 37.5L5.5 29.2C4.6 28.7 4 27.7 4 26.6V13.4C4 12.3 4.6 11.3 5.5 10.8L20 2.5Z"
          fill="currentColor"
        />
      </svg>
      <span
        className={`absolute inset-0 flex items-center justify-center transition-colors duration-200 ${
          isActive
            ? "text-[#ff5a1f]"
            : "text-[#141414] group-hover:text-[#e85d04]"
        }`}
      >
        {children}
      </span>
    </span>
  );
}

const USE_CASE_ICONS = [
  // 01 IT & Web Services
  <svg key="web" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <rect x="2.2" y="3" width="11.6" height="10" rx="2" stroke="currentColor" strokeWidth="1.3" />
    <path d="M2.2 6H13.8M5.8 8.7L4.4 10L5.8 11.3M10.2 8.7L11.6 10L10.2 11.3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  // 02 Email & Business Solutions
  <svg key="email" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 2.2V13.8M3 5.1L13 10.9M13 5.1L3 10.9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
  </svg>,
  // 03 Digital & Lead Generation
  <svg key="growth" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.3" />
    <path d="M5.5 9.8L7.4 7.8L8.9 9.2L11 6.6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  // 04 Mobile App Development
  <svg key="mobile" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <rect x="4.6" y="2" width="6.8" height="12" rx="1.6" stroke="currentColor" strokeWidth="1.3" />
    <circle cx="8" cy="11.6" r="0.65" fill="currentColor" />
  </svg>,
  // 05 Networking & Infrastructure
  <svg key="infra" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="8" cy="3.5" r="1.4" stroke="currentColor" strokeWidth="1.25" />
    <circle cx="3.8" cy="12" r="1.4" stroke="currentColor" strokeWidth="1.25" />
    <circle cx="12.2" cy="12" r="1.4" stroke="currentColor" strokeWidth="1.25" />
    <path d="M8 4.9V8M8 8L4.7 10.9M8 8L11.3 10.9" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
  </svg>,
  // 06 Technical Support & Maintenance
  <svg key="support" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <circle cx="8" cy="5.5" r="2.1" stroke="currentColor" strokeWidth="1.3" />
    <path d="M3.2 13C3.9 10.6 5.7 9.5 8 9.5C10.3 9.5 12.1 10.6 12.8 13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
  </svg>,
];

const SHORT_DESCRIPTIONS = {
  "01": "Websites, custom software, web apps, and CRM/ERP platforms.",
  "02": "Business email, domains, hosting, and Google Workspace setup.",
  "03": "Digital marketing, SEO, social content, and lead workflows.",
  "04": "Android & iOS app planning, UI/UX, and business API integration.",
  "05": "Office networks, Wi-Fi, LAN cabling, servers, and cloud setup.",
  "06": "Remote & onsite IT support, hardware setup, backups, and care.",
};

export default function UseCasesSection({ onOpenEnquiry }) {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-label="Tech Hustle Solutions capabilities and use cases"
      className="bg-[#f5efea] px-5 py-20 text-[#141414] sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Editorial Heading matching reference */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="pb-12 sm:pb-14"
        >
          <h2 className="text-[2rem] font-normal leading-[1.12] tracking-[-0.025em] text-[#141414] sm:text-[2.65rem] lg:text-[2.95rem]">
            <span className="block">Use cases.</span>
            <span className="block text-[#847770]">
              Where practical technology powers your growth.
            </span>
          </h2>
        </motion.div>

        {/* Horizontal Hairline Rows */}
        <div className="border-b border-[#e5ddd6]">
          {SERVICE_PILLARS.map((pillar, idx) => {
            const isExpanded = expandedIndex === idx;
            return (
              <motion.div
                key={pillar.number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="border-t border-[#e5ddd6]"
              >
                <button
                  type="button"
                  onClick={() =>
                    setExpandedIndex((prev) => (prev === idx ? null : idx))
                  }
                  aria-expanded={isExpanded}
                  className="group flex w-full flex-col gap-3 py-6 text-left transition-colors duration-200 hover:bg-white/40 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-3"
                >
                  {/* Left: Hex Badge + Title */}
                  <div className="flex items-center gap-4 sm:w-[46%]">
                    <HexBadge isActive={isExpanded}>
                      {USE_CASE_ICONS[idx]}
                    </HexBadge>
                    <span className="text-lg font-normal tracking-[-0.01em] text-[#141414] transition-colors group-hover:text-[#d95a00] sm:text-[1.22rem]">
                      {pillar.title}
                    </span>
                  </div>

                  {/* Right: Concise 1-line summary + Square Arrow Button */}
                  <div className="flex items-center justify-between gap-4 pl-14 sm:w-[54%] sm:pl-0">
                    <span className="text-xs leading-relaxed text-[#27272a] sm:text-[13px]">
                      {SHORT_DESCRIPTIONS[pillar.number] || pillar.summary}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-xs transition-all duration-200 ${
                        isExpanded
                          ? "rotate-90 bg-[#ff5a1f] text-white"
                          : "bg-[#eae3dc] text-[#141414] group-hover:translate-x-0.5 group-hover:bg-[#ff5a1f] group-hover:text-white"
                      }`}
                    >
                      →
                    </span>
                  </div>
                </button>

                {/* Expandable Details Drawer */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? false
                          : { height: 0, opacity: 0 }
                      }
                      animate={{ height: "auto", opacity: 1 }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.24, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="flex flex-col justify-between gap-4 pb-6 pl-14 pr-3 sm:flex-row sm:items-center">
                        <div className="space-y-2.5">
                          <p className="max-w-xl text-sm text-[#574f4a]">
                            {pillar.summary}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {pillar.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-[#dfd5cd] bg-white/80 px-2.5 py-0.5 text-[11px] font-medium text-[#3f3a36]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onOpenEnquiry?.(pillar.title)}
                          className="shrink-0 self-start rounded-full bg-[#ff5a1f] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#e84e16] sm:self-center"
                        >
                          Request {pillar.title} ↗
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}


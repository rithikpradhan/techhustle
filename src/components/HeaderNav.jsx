"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { NAV_LINKS, SERVICE_PILLARS, SITE_INFO } from "@/data/siteContent";

function BrandMark({ isScrolled }) {
  return (
    <Link
      href="/"
      aria-label={SITE_INFO.name}
      className={`group inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full transition focus:outline-none focus-visible:ring-2 ${
        isScrolled
          ? "bg-transparent px-2 py-1 focus-visible:ring-[#ff5a1f]"
          : "bg-white px-3.5 py-1.5 shadow-[0_4px_14px_rgba(120,45,0,0.16)] focus-visible:ring-white"
      }`}
    >
      <Image
        src={SITE_INFO.logoPath}
        alt={SITE_INFO.name}
        width={420}
        height={230}
        priority
        className="h-7 w-auto object-contain select-none sm:h-8"
      />
    </Link>
  );
}

export default function HeaderNav({ onOpenEnquiry, onSelectService }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredHref, setHoveredHref] = useState(null);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-40 px-4 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div
          className={`pointer-events-auto flex items-center justify-between gap-3 rounded-full border px-2 py-1.5 backdrop-blur-xl transition-all duration-300 sm:gap-4 sm:px-3 ${
            isScrolled
              ? "border-[#e5ddd6]/90 bg-white/92 text-[#141414] shadow-[0_14px_38px_-10px_rgba(20,20,20,0.14)]"
              : "border-white/30 bg-white/15 text-white shadow-[0_12px_34px_-10px_rgba(120,45,0,0.22)]"
          }`}
        >
          {/* Left: Compact Brand Lockup */}
          <BrandMark isScrolled={isScrolled} />

          {/* Center: Clean Horizontal Pill Links */}
          <nav
            aria-label="Primary Navigation"
            onMouseLeave={() => setHoveredHref(null)}
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_LINKS.map((item) => {
              const isServices = item.hasDropdown;
              const isHovered = hoveredHref === item.href;

              if (isServices) {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => {
                      setHoveredHref(item.href);
                      setServicesOpen(true);
                    }}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setServicesOpen(false)}
                      className={`relative z-10 inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                        isScrolled
                          ? "text-[#27272a] hover:text-[#141414]"
                          : "text-white/95 hover:text-white"
                      }`}
                    >
                      {isHovered && !prefersReducedMotion && (
                        <motion.span
                          layoutId="navPillHover"
                          transition={{ type: "spring", stiffness: 360, damping: 28 }}
                          className={`absolute inset-0 -z-10 rounded-full ${
                            isScrolled ? "bg-[#f5efea]" : "bg-white/20"
                          }`}
                        />
                      )}
                      <span>{item.label}</span>
                      <svg
                        width="10"
                        height="10"
                        viewBox="0 0 10 10"
                        fill="none"
                        aria-hidden="true"
                        className={`transition-transform duration-200 ${
                          servicesOpen ? "rotate-180" : ""
                        }`}
                      >
                        <path
                          d="M2.5 3.75L5 6.25L7.5 3.75"
                          stroke="currentColor"
                          strokeWidth="1.35"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Link>

                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={prefersReducedMotion ? false : { opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.16 }}
                          className="absolute left-0 top-full mt-3 w-72 rounded-2xl border border-[#e5ddd6] bg-white/96 p-2 text-[#141414] shadow-[0_24px_50px_-12px_rgba(20,20,20,0.18)] backdrop-blur-xl"
                        >
                          {SERVICE_PILLARS.map((svc) => (
                            <Link
                              key={svc.number}
                              href="/services"
                              onClick={() => {
                                setServicesOpen(false);
                              }}
                              className="flex items-start gap-2.5 rounded-xl px-3 py-2 transition hover:bg-[#f7efe5]"
                            >
                              <span className="mt-0.5 text-[10px] font-semibold text-[#ff5a1f]">
                                {svc.number}
                              </span>
                              <span>
                                <span className="block text-xs font-semibold text-[#141414]">
                                  {svc.title}
                                </span>
                                <span className="line-clamp-1 block text-[11px] text-[#78716c]">
                                  {svc.summary}
                                </span>
                              </span>
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => setHoveredHref(item.href)}
                  className={`relative z-10 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                    isScrolled
                      ? "text-[#27272a] hover:text-[#141414]"
                      : "text-white/95 hover:text-white"
                  }`}
                >
                  {isHovered && !prefersReducedMotion && (
                    <motion.span
                      layoutId="navPillHover"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className={`absolute inset-0 -z-10 rounded-full ${
                        isScrolled ? "bg-[#f5efea]" : "bg-white/20"
                      }`}
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Primary Pill CTA + Mobile Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => onOpenEnquiry?.()}
              className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition-all duration-200 sm:px-5 sm:py-2 sm:text-[13px] ${
                isScrolled
                  ? "bg-[#ff5a1f] text-white shadow-[0_6px_18px_rgba(255,90,31,0.3)] hover:bg-[#e84e16]"
                  : "bg-white text-[#d95a00] shadow-sm hover:bg-[#fbe6c2]"
              }`}
            >
              Start Project <span aria-hidden="true">↗</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition md:hidden ${
                isScrolled
                  ? "border-[#e5ddd6] bg-[#f7efe5] text-[#141414]"
                  : "border-white/30 bg-white/15 text-white"
              }`}
            >
              {mobileOpen ? (
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              ) : (
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M2.5 5H13.5M2.5 8.5H13.5M2.5 12H13.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Clean Frosted Theme Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="pointer-events-auto mt-2.5 rounded-3xl border border-[#e5ddd6] bg-white/95 p-4 text-[#141414] shadow-2xl backdrop-blur-xl md:hidden"
            >
              <div className="flex items-center justify-between border-b border-[#efe7df] pb-3">
                <Image
                  src={SITE_INFO.logoPath}
                  alt={SITE_INFO.name}
                  width={420}
                  height={230}
                  className="h-7 w-auto object-contain select-none"
                />
                <span className="text-[11px] font-medium text-[#78716c]">
                  Menu
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl border border-[#efe7df] bg-[#faf6f2] px-3.5 py-2.5 text-sm font-medium text-[#141414] transition hover:border-[#ff5a1f]/45 hover:bg-[#f7efe5]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

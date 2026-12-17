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
      className={`group pointer-events-auto inline-flex shrink-0 items-center justify-center justify-self-start overflow-hidden rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 ${
        isScrolled
          ? "border border-[#e5ddd6]/85 bg-white/95 px-4 py-1.5 shadow-[0_8px_22px_-6px_rgba(20,20,20,0.12)] backdrop-blur-md focus-visible:ring-[#ff5a1f]"
          : "bg-white px-4 py-1.5 shadow-[0_6px_18px_rgba(120,45,0,0.18)] focus-visible:ring-white"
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

export default function HeaderNav({
  onOpenEnquiry,
  onSelectService,
  lightHero = false,
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredHref, setHoveredHref] = useState(null);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const isLightSurface = isScrolled || lightHero;

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-40 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex items-center justify-between gap-3 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-4">
          {/* Left: Standalone Brand Lockup */}
          <BrandMark isScrolled={isLightSurface} />

          {/* Center: Dedicated Floating Pill Navigation */}
          <nav
            aria-label="Primary Navigation"
            onMouseLeave={() => setHoveredHref(null)}
            className={`pointer-events-auto hidden items-center gap-0.5 justify-self-center rounded-full border px-2 py-1.5 backdrop-blur-xl transition-all duration-300 md:flex ${
              isLightSurface
                ? "border-[#e2dde6]/90 bg-[#f1eff5]/92 text-[#141414] shadow-[0_10px_28px_-8px_rgba(20,20,20,0.12)]"
                : "border-white/30 bg-white/18 text-white shadow-[0_10px_28px_-8px_rgba(120,45,0,0.2)]"
            }`}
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
                      className={`relative z-10 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[14.5px] font-medium transition-colors lg:px-5 lg:text-[15px] ${
                        isLightSurface
                          ? "text-[#1e2430] hover:text-[#0b132b]"
                          : "text-white/95 hover:text-white"
                      }`}
                    >
                      {isHovered && !prefersReducedMotion && (
                        <motion.span
                          layoutId="navPillHover"
                          transition={{ type: "spring", stiffness: 360, damping: 28 }}
                          className={`absolute inset-0 -z-10 rounded-full ${
                            isLightSurface ? "bg-white/90 shadow-xs" : "bg-white/22"
                          }`}
                        />
                      )}
                      <span>{item.label}</span>
                      <svg
                        width="11"
                        height="11"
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
                          strokeWidth="1.45"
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
                                <span className="block text-[13px] font-semibold text-[#141414]">
                                  {svc.title}
                                </span>
                                <span className="line-clamp-1 block text-xs text-[#78716c]">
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
                  className={`relative z-10 rounded-full px-4 py-1.5 text-[14.5px] font-medium transition-colors lg:px-5 lg:text-[15px] ${
                    isLightSurface
                      ? "text-[#1e2430] hover:text-[#0b132b]"
                      : "text-white/95 hover:text-white"
                  }`}
                >
                  {isHovered && !prefersReducedMotion && (
                    <motion.span
                      layoutId="navPillHover"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className={`absolute inset-0 -z-10 rounded-full ${
                        isLightSurface ? "bg-white/90 shadow-xs" : "bg-white/22"
                      }`}
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Single Action Pill + Mobile Toggle */}
          <div className="pointer-events-auto flex items-center gap-2 justify-self-end">
            <button
              type="button"
              onClick={() => onOpenEnquiry?.()}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-200 sm:px-5 sm:py-2 sm:text-[14.5px] lg:text-[15px] ${
                isLightSurface
                  ? "bg-gradient-to-b from-[#232b3d] to-[#0b132b] text-white shadow-[0_8px_22px_-4px_rgba(11,19,43,0.38)] hover:from-[#2d374e] hover:to-[#132042]"
                  : "bg-gradient-to-b from-[#1f293d] to-[#0b132b] text-white shadow-[0_8px_22px_-4px_rgba(11,19,43,0.34)] hover:from-[#2b3752] hover:to-[#132042]"
              }`}
            >
              Start Project
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition md:hidden ${
                isLightSurface
                  ? "border-[#e5ddd6] bg-white/95 text-[#141414] shadow-xs"
                  : "border-white/35 bg-white/15 text-white backdrop-blur-md"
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
                    className="rounded-xl border border-[#efe7df] bg-[#faf6f2] px-3.5 py-2.5 text-[15px] font-medium text-[#141414] transition hover:border-[#ff5a1f]/45 hover:bg-[#f7efe5]"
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

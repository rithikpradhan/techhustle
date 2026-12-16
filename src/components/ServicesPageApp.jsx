"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import EnquiryModal from "@/components/EnquiryModal";
import FooterSection from "@/components/FooterSection";
import HeaderNav from "@/components/HeaderNav";
import ServiceDeckCards from "@/components/ServiceDeckCards";
import { SITE_INFO } from "@/data/siteContent";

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
        onOpenEnquiry={() => openEnquiry()}
        onSelectService={(title) => openEnquiry(title)}
      />

      {/* Radiant Orange Top Banner matching Home Hero Theme */}
      <section
        className="relative overflow-hidden px-5 pb-28 pt-36 text-center text-white sm:px-8 sm:pb-32 sm:pt-40"
        style={{
          background:
            "radial-gradient(64% 75% at 50% 42%, #ffa726 0%, #f57c00 48%, #df5e00 84%, #c94e00 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 blur-3xl"
          style={{
            background: "radial-gradient(circle, #ffc65c 0%, rgba(255,140,26,0) 70%)",
          }}
        />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="relative z-10 mx-auto max-w-3xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#fbe6c2]">
            {SITE_INFO.name} · Services
          </p>
          <h1 className="mt-3 text-4xl font-semibold leading-[1.08] tracking-[-0.025em] text-white sm:text-5xl lg:text-[3.5rem]">
            Technology services,
            <br />
            built around your business.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
            Scroll down to move through every capability—from websites and custom
            software to cloud infrastructure and ongoing technical care.
          </p>
        </motion.div>

        {/* Soft bottom mist fade into pure white ServiceDeckCards stage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 sm:h-28"
          style={{
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.6) 60%, #ffffff 100%)",
          }}
        />
      </section>

      {/* Overlapping Right-to-Left Scrolling Service Cards */}
      <ServiceDeckCards onOpenEnquiry={(topic) => openEnquiry(topic)} />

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


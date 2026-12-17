"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import EnquiryModal from "@/components/EnquiryModal";
import FooterSection from "@/components/FooterSection";
import HeaderNav from "@/components/HeaderNav";
import { PROJECT_TYPES, SITE_INFO } from "@/data/siteContent";

const CONTACT_FAQS = [
  {
    question: "What technology services does Tech Hustle Solutions provide?",
    answer:
      "We build business websites, e-commerce stores, custom web applications, CRM/ERP platforms, Android & iOS mobile apps, Google Workspace & business email setups, office Wi-Fi/LAN networking, and ongoing remote or onsite IT support.",
  },
  {
    question: "How do I start a website, custom software, or IT project?",
    answer:
      "Select your project type in the enquiry form above and briefly share your goals or technical challenges. Once a backend submission channel or consultation slot is connected, our engineering team reviews your scope and recommends the right architecture.",
  },
  {
    question: "Do you support both remote businesses and onsite office setups?",
    answer:
      "Yes. Software engineering, web platforms, cloud deployments, SEO, and remote helpdesk work seamlessly worldwide, while office Wi-Fi, structured LAN cabling, server setup, and workstation maintenance are supported for onsite environments.",
  },
  {
    question: "Do you provide ongoing maintenance after launch?",
    answer:
      "Yes. Every website, custom application, or infrastructure deployment can be paired with proactive monitoring, backups, software updates, and responsive remote or onsite technical support.",
  },
];

export default function ContactPageApp() {
  const prefersReducedMotion = useReducedMotion();
  const nameInputRef = useRef(null);

  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryTopic, setEnquiryTopic] = useState("");
  const [modalKey, setModalKey] = useState(0);

  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    projectType: "",
    description: "",
  });
  const [error, setError] = useState("");
  const [submittedPreview, setSubmittedPreview] = useState(null);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const openEnquiry = (topic = "") => {
    setEnquiryTopic(topic);
    setModalKey((k) => k + 1);
    setEnquiryOpen(true);
  };

  const focusContactForm = () => {
    nameInputRef.current?.focus();
    nameInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !formState.firstName.trim() ||
      !formState.lastName.trim() ||
      !formState.phone.trim() ||
      !formState.description.trim()
    ) {
      setError("Please fill in your name, contact number, and project description.");
      return;
    }
    setError("");
    setSubmittedPreview({ ...formState });
  };

  return (
    <main className="min-h-screen w-full bg-[#f7efe5] text-[#0b132b]">
      <HeaderNav
        lightHero
        onOpenEnquiry={() => openEnquiry()}
        onSelectService={(title) => openEnquiry(title)}
      />

      {/* Main Contact Split Section matching reference layout with Tech Hustle theme */}
      <section
        className="relative overflow-hidden bg-[#f7efe5] pt-32 pb-20 sm:pt-40 sm:pb-24"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(255, 90, 31, 0.12) 0%, rgba(247, 239, 229, 0.94) 38%, #faf6f1 100%)",
        }}
      >
        {/* Soft corner glow accents echoing the reference canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-12 h-[420px] w-[420px] rounded-full opacity-45 blur-3xl"
          style={{
            background: "radial-gradient(circle, rgba(255, 138, 48, 0.28) 0%, rgba(255, 167, 38, 0) 72%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-10 h-[380px] w-[380px] rounded-full opacity-40 blur-3xl"
          style={{
            background: "radial-gradient(circle, rgba(245, 124, 0, 0.22) 0%, rgba(255, 167, 38, 0) 72%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-10">
            {/* Left Column: Brand Greeting, Direct Details & Availability */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="lg:col-span-5"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#ff5a1f]">
                {SITE_INFO.name}
              </p>

              <h1 className="mt-3 text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-[#0b132b] sm:text-4xl lg:text-[2.65rem]">
                We&apos;re Here for You,{" "}
                <span className="text-[#ff5a1f]">Always!</span>
              </h1>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#57534e] sm:text-[15px]">
                Our engineering and IT specialists are ready to answer your
                questions about custom websites, software systems, cloud setup,
                and ongoing technical support.
              </p>

              {/* Direct Contact Rows */}
              <div className="mt-8 space-y-4 border-b border-[#e5ddd6] pb-8 text-sm text-[#141414]">
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#ff5a1f] shadow-xs">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M3.2 2.5H5.8L7 5.5L5.4 6.6C6.1 8 7.2 9.1 8.6 9.8L9.7 8.2L12.7 9.4V12C12.7 12.7 12.1 13.3 11.4 13.3C6.8 13 3.2 9.4 2.9 4.8C2.9 4.1 2.5 2.5 3.2 2.5Z"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>
                    <span className="font-medium text-[#0b132b]">+91 00000 00000</span>
                    <span className="ml-2 text-[11px] text-[#78716c]">(Placeholder)</span>
                  </span>
                </div>

                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#ff5a1f] shadow-xs">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <rect x="2" y="3.5" width="12" height="9" rx="2" stroke="currentColor" strokeWidth="1.4" />
                      <path d="M2.5 5L8 8.7L13.5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                    </svg>
                  </span>
                  <span>
                    <span className="font-medium text-[#0b132b]">
                      hello@techhustlesolutions.com
                    </span>
                    <span className="ml-2 text-[11px] text-[#78716c]">(Placeholder)</span>
                  </span>
                </div>

                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#ff5a1f] shadow-xs">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M8 14C8 14 12.5 10.2 12.5 6.8C12.5 4.3 10.5 2.3 8 2.3C5.5 2.3 3.5 4.3 3.5 6.8C3.5 10.2 8 14 8 14Z"
                        stroke="currentColor"
                        strokeWidth="1.4"
                      />
                      <circle cx="8" cy="6.8" r="1.6" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </span>
                  <span className="font-medium text-[#0b132b]">
                    Digital Studio · Remote &amp; Onsite Worldwide
                  </span>
                </div>
              </div>

              {/* Ways of communication | Response hours */}
              <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold text-[#0b132b]">
                    Ways of communication:
                  </p>
                  <div className="mt-3 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={focusContactForm}
                      aria-label="Write a project enquiry"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#dfd5cb] bg-white text-[#0b132b] transition hover:border-[#ff5a1f] hover:text-[#ff5a1f]"
                    >
                      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <rect x="2" y="3.5" width="12" height="9" rx="2" stroke="currentColor" strokeWidth="1.4" />
                        <path d="M2.5 5L8 8.7L13.5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                      </svg>
                    </button>

                    <button
                      type="button"
                      onClick={() => openEnquiry("Technical Support")}
                      aria-label="Open quick consultation modal"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#dfd5cb] bg-white text-[#0b132b] transition hover:border-[#ff5a1f] hover:text-[#ff5a1f]"
                    >
                      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path
                          d="M3.2 2.5H5.8L7 5.5L5.4 6.6C6.1 8 7.2 9.1 8.6 9.8L9.7 8.2L12.7 9.4V12C12.7 12.7 12.1 13.3 11.4 13.3C6.8 13 3.2 9.4 2.9 4.8C2.9 4.1 2.5 2.5 3.2 2.5Z"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>

                    <a
                      href={SITE_INFO.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Visit Tech Hustle Solutions website"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#dfd5cb] bg-white text-[#0b132b] transition hover:border-[#ff5a1f] hover:text-[#ff5a1f]"
                    >
                      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.4" />
                        <path
                          d="M2.8 8H13.2M8 2.5C9.7 4.4 9.7 11.6 8 13.5M8 2.5C6.3 4.4 6.3 11.6 8 13.5"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                      </svg>
                    </a>
                  </div>
                </div>

                <div className="sm:border-l sm:border-[#e5ddd6] sm:pl-6">
                  <p className="text-xs font-semibold text-[#0b132b]">
                    Response hours:
                  </p>
                  <p className="mt-2.5 text-sm text-[#57534e]">
                    Mon–Sat, 9 AM – 7 PM
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#78716c]">
                    (Sample studio schedule)
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Frosted White Contact Form Card */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
              className="rounded-[28px] border border-[#ebe2d8] bg-white/92 p-6 shadow-[0_28px_70px_-18px_rgba(20,20,20,0.11)] backdrop-blur-xl sm:p-8 lg:col-span-7 lg:p-10"
            >
              {!submittedPreview ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-medium text-[#57534e]">
                        First name <span className="text-[#ff5a1f]">*</span>
                      </span>
                      <input
                        ref={nameInputRef}
                        required
                        value={formState.firstName}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, firstName: e.target.value }))
                        }
                        placeholder="First name"
                        className="w-full rounded-xl border border-[#ece5dd] bg-[#f8f5f1] px-4 py-3 text-sm text-[#0b132b] transition placeholder:text-[#a8a29e] focus:border-[#ff5a1f] focus:bg-white focus:outline-none"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1.5 block text-xs font-medium text-[#57534e]">
                        Last name <span className="text-[#ff5a1f]">*</span>
                      </span>
                      <input
                        required
                        value={formState.lastName}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, lastName: e.target.value }))
                        }
                        placeholder="Last name"
                        className="w-full rounded-xl border border-[#ece5dd] bg-[#f8f5f1] px-4 py-3 text-sm text-[#0b132b] transition placeholder:text-[#a8a29e] focus:border-[#ff5a1f] focus:bg-white focus:outline-none"
                      />
                    </label>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-medium text-[#57534e]">
                        Contact number <span className="text-[#ff5a1f]">*</span>
                      </span>
                      <input
                        type="tel"
                        required
                        value={formState.phone}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, phone: e.target.value }))
                        }
                        placeholder="+91"
                        className="w-full rounded-xl border border-[#ece5dd] bg-[#f8f5f1] px-4 py-3 text-sm text-[#0b132b] transition placeholder:text-[#a8a29e] focus:border-[#ff5a1f] focus:bg-white focus:outline-none"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1.5 block text-xs font-medium text-[#57534e]">
                        Email (optional)
                      </span>
                      <input
                        type="email"
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, email: e.target.value }))
                        }
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-[#ece5dd] bg-[#f8f5f1] px-4 py-3 text-sm text-[#0b132b] transition placeholder:text-[#a8a29e] focus:border-[#ff5a1f] focus:bg-white focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-1.5 block text-xs font-medium text-[#57534e]">
                      Service or project type
                    </span>
                    <select
                      value={formState.projectType}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, projectType: e.target.value }))
                      }
                      className="w-full rounded-xl border border-[#ece5dd] bg-[#f8f5f1] px-4 py-3 text-sm text-[#0b132b] transition focus:border-[#ff5a1f] focus:bg-white focus:outline-none"
                    >
                      <option value="">Select service (optional)</option>
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="mb-1.5 flex items-center justify-between text-xs font-medium text-[#57534e]">
                      <span>
                        Description <span className="text-[#ff5a1f]">*</span>
                      </span>
                      <span className="font-mono text-[11px] text-[#a8a29e]">
                        {formState.description.length}/600
                      </span>
                    </span>
                    <textarea
                      required
                      maxLength={600}
                      rows={4}
                      value={formState.description}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, description: e.target.value }))
                      }
                      placeholder="Tell us about your project, website, software workflow, or IT support needs..."
                      className="w-full resize-none rounded-xl border border-[#ece5dd] bg-[#f8f5f1] px-4 py-3 text-sm text-[#0b132b] transition placeholder:text-[#a8a29e] focus:border-[#ff5a1f] focus:bg-white focus:outline-none"
                    />
                  </label>

                  {error && (
                    <p className="text-xs font-medium text-red-600" role="alert">
                      {error}
                    </p>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex min-w-[148px] items-center justify-center rounded-xl bg-[#ff5a1f] px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_26px_rgba(255,90,31,0.28)] transition hover:-translate-y-0.5 hover:bg-[#e84e16]"
                    >
                      Send
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ff5a1f]">
                      Enquiry Brief Ready
                    </p>
                    <h2 className="mt-1 text-xl font-semibold text-[#0b132b]">
                      Thank you, {submittedPreview.firstName}
                    </h2>
                  </div>

                  <div className="space-y-2.5 rounded-2xl border border-[#ece5dd] bg-[#faf7f4] p-4 text-xs text-[#27272a]">
                    <p>
                      <strong className="text-[#0b132b]">Name:</strong>{" "}
                      {submittedPreview.firstName} {submittedPreview.lastName}
                    </p>
                    <p>
                      <strong className="text-[#0b132b]">Contact:</strong>{" "}
                      {submittedPreview.phone}
                      {submittedPreview.email ? ` · ${submittedPreview.email}` : ""}
                    </p>
                    {submittedPreview.projectType && (
                      <p>
                        <strong className="text-[#0b132b]">Service:</strong>{" "}
                        {submittedPreview.projectType}
                      </p>
                    )}
                    <p>
                      <strong className="text-[#0b132b]">Requirements:</strong>{" "}
                      {submittedPreview.description}
                    </p>
                  </div>

                  <p className="rounded-xl border border-[#f5d0a9] bg-[#fff7ed] px-4 py-3 text-xs leading-relaxed text-[#7c2d12]">
                    Preview mode: No backend email or CRM integration is
                    configured yet, so nothing was transmitted externally.
                    Connect your preferred API or mail handler before going live.
                  </p>

                  <button
                    type="button"
                    onClick={() => setSubmittedPreview(null)}
                    className="rounded-xl border border-[#dfd5cb] bg-white px-5 py-2.5 text-xs font-semibold text-[#0b132b] transition hover:border-[#ff5a1f] hover:text-[#ff5a1f]"
                  >
                    Edit Message
                  </button>
                </div>
              )}
            </motion.div>
          </div>

          {/* Frequently Asked Questions Section matching bottom of reference */}
          <div className="mt-20 border-t border-[#e7dfd6] pt-16 sm:mt-24">
            <div className="mx-auto max-w-2xl text-center">
              <span
                aria-hidden="true"
                className="mx-auto block h-1 w-10 rounded-full bg-[#ff5a1f]"
              />
              <h2 className="mt-4 text-2xl font-semibold tracking-[-0.02em] text-[#0b132b] sm:text-3xl">
                Frequently asked questions
              </h2>
              <p className="mt-2.5 text-sm text-[#57534e]">
                In this section you will find answers to common questions about
                our projects, timelines, and support.
              </p>
            </div>

            <div className="mx-auto mt-10 max-w-3xl space-y-3">
              {CONTACT_FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={faq.question}
                    className="overflow-hidden rounded-2xl border border-[#e8dfd5] bg-white/85 backdrop-blur-sm transition hover:border-[#ff5a1f]/35"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#0b132b] sm:px-6 sm:text-[15px]"
                    >
                      <span>{faq.question}</span>
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs transition ${
                          isOpen
                            ? "bg-[#ff5a1f] text-white"
                            : "bg-[#f7efe5] text-[#0b132b]"
                        }`}
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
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
                          transition={{ duration: 0.22, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <p className="border-t border-[#f3ece4] px-5 py-4 text-sm leading-relaxed text-[#57534e] sm:px-6">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Cream transition strip aligning with FooterSection top arch */}
      <div className="h-8 bg-gradient-to-b from-[#faf6f1] to-[#f7efe5]" aria-hidden="true" />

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


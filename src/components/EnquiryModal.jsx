"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECT_TYPES, SITE_INFO } from "@/data/siteContent";

function mapInitialProjectType(prefill) {
  if (!prefill) return "";
  const lower = prefill.toLowerCase();
  if (lower.includes("web") || lower.includes("it & web")) return "Website Development";
  if (lower.includes("crm")) return "CRM / ERP Solution";
  if (lower.includes("mobile")) return "Mobile Application";
  if (lower.includes("digital")) return "Digital Marketing";
  if (lower.includes("email")) return "Email & Business Setup";
  if (lower.includes("network")) return "Networking & Infrastructure";
  if (lower.includes("support")) return "Technical Support";
  return "Custom Software / Web Application";
}

export default function EnquiryModal({ isOpen, initialTopic, onClose }) {
  const [formState, setFormState] = useState(() => ({
    projectType: mapInitialProjectType(initialTopic),
    name: "",
    company: "",
    email: "",
    phone: "",
    requirements: initialTopic ? `Interested in: ${initialTopic}` : "",
  }));
  const [submitted, setSubmitted] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !formState.projectType ||
      !formState.name.trim() ||
      !formState.email.trim() ||
      !formState.phone.trim() ||
      !formState.requirements.trim()
    ) {
      setError("Please fill in all required fields before preparing your enquiry.");
      return;
    }
    setError("");
    setSubmitted({ ...formState });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#070d1d]/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 text-[#0b132b] shadow-2xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ff5a1f]">
                  {SITE_INFO.name}
                </p>
                <h2 id="enquiry-modal-title" className="mt-1 text-xl font-semibold">
                  {submitted ? "Enquiry Brief Prepared" : "Start a Project Enquiry"}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="rounded-full border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100"
              >
                Close
              </button>
            </div>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4 text-sm">
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold text-slate-700">
                    Project type *
                  </span>
                  <select
                    required
                    value={formState.projectType}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, projectType: e.target.value }))
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#ff5a1f] focus:outline-none"
                  >
                    <option value="">Select project type</option>
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block text-xs font-semibold text-slate-700">
                      Your name *
                    </span>
                    <input
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, name: e.target.value }))
                      }
                      placeholder="Full name"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#ff5a1f] focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-xs font-semibold text-slate-700">
                      Company name (optional)
                    </span>
                    <input
                      value={formState.company}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, company: e.target.value }))
                      }
                      placeholder="Company or organisation"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#ff5a1f] focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block text-xs font-semibold text-slate-700">
                      Email address *
                    </span>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, email: e.target.value }))
                      }
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#ff5a1f] focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-xs font-semibold text-slate-700">
                      Phone number *
                    </span>
                    <input
                      type="tel"
                      required
                      value={formState.phone}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, phone: e.target.value }))
                      }
                      placeholder="+91"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#ff5a1f] focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-700">
                    <span>Tell us about your requirements *</span>
                    <span className="font-mono text-[11px] font-normal text-slate-400">
                      {formState.requirements.length}/500
                    </span>
                  </span>
                  <textarea
                    required
                    maxLength={500}
                    rows={3}
                    value={formState.requirements}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, requirements: e.target.value }))
                    }
                    placeholder="Project goals, features, current challenges..."
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#ff5a1f] focus:outline-none"
                  />
                </label>

                {error && (
                  <p className="text-xs font-medium text-red-600" role="alert">
                    {error}
                  </p>
                )}

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-[#ff5a1f] px-5 py-2.5 text-xs font-semibold text-white shadow-md transition hover:bg-[#e84e16]"
                  >
                    Prepare Enquiry Summary →
                  </button>
                </div>
              </form>
            ) : (
              <div className="mt-5 space-y-4 text-sm">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2 text-xs">
                  <p>
                    <strong className="text-slate-700">Project Type:</strong>{" "}
                    {submitted.projectType}
                  </p>
                  <p>
                    <strong className="text-slate-700">Name:</strong>{" "}
                    {submitted.name}
                    {submitted.company ? ` (${submitted.company})` : ""}
                  </p>
                  <p>
                    <strong className="text-slate-700">Contact:</strong>{" "}
                    {submitted.email} · {submitted.phone}
                  </p>
                  <p>
                    <strong className="text-slate-700">Requirements:</strong>{" "}
                    {submitted.requirements}
                  </p>
                </div>

                <p className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
                  Preview mode: No backend email/CRM integration is configured yet, so
                  nothing was transmitted externally. Connect a form handler or API route
                  when deploying.
                </p>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Edit Details
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-xl bg-[#0b132b] px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}


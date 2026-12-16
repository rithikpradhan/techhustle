"use client";

import { useState } from "react";
import ContributorsSection from "@/components/ContributorsSection";
import EnquiryModal from "@/components/EnquiryModal";
import FooterSection from "@/components/FooterSection";
import HeroSection from "@/components/HeroSection";
import ReviewsSection from "@/components/ReviewsSection";
import ShowcaseSection from "@/components/ShowcaseSection";
import UseCasesSection from "@/components/UseCasesSection";

export default function TechHustleApp() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryTopic, setEnquiryTopic] = useState("");
  const [modalKey, setModalKey] = useState(0);

  const openEnquiry = (topic = "") => {
    setEnquiryTopic(topic);
    setModalKey((k) => k + 1);
    setEnquiryOpen(true);
  };

  return (
    <main className="min-h-screen w-full bg-[#f7efe5] text-[#0b132b]">
      <HeroSection
        onOpenEnquiry={() => openEnquiry()}
        onSelectService={(title) => openEnquiry(title)}
      />

      <ShowcaseSection onOpenEnquiry={(topic) => openEnquiry(topic)} />

      <UseCasesSection onOpenEnquiry={(topic) => openEnquiry(topic)} />

      <ContributorsSection onSelectDiscipline={(topic) => openEnquiry(topic)} />

      <ReviewsSection />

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

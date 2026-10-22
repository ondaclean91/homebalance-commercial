'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import InsightSection from '@/components/InsightSection';
import ServiceSection from '@/components/ServiceSection';
import ProcessSection from '@/components/ProcessSection';
import CoverageSection from '@/components/CoverageSection';
import ReviewSection from '@/components/ReviewSection';
import CtaBanner from '@/components/CtaBanner';
import InquiryFormSection from '@/components/InquiryFormSection';
import Footer from '@/components/Footer';
import FloatingBanner from '@/components/FloatingBanner';
import InquiryModal from '@/components/InquiryModal';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-[#2563EB] selection:text-white">
      {/* Top Sticky Navbar */}
      <Navbar onOpenInquiryModal={() => setIsModalOpen(true)} />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero onOpenInquiryModal={() => setIsModalOpen(true)} />

        {/* Service Offerings */}
        <ServiceSection onOpenInquiryModal={() => setIsModalOpen(true)} />

        {/* 4-Step Process Section */}
        <ProcessSection />

        {/* Insight Section */}
        <InsightSection />

        {/* Nationwide Coverage */}
        <CoverageSection />

        {/* Reviews & Before/After */}
        <ReviewSection />

        {/* Bottom CTA Banner */}
        <CtaBanner onOpenInquiryModal={() => setIsModalOpen(true)} />

        {/* Inquiry Form Section */}
        <InquiryFormSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Bottom Sticky Floating Banner Bar */}
      <FloatingBanner onOpenInquiryModal={() => setIsModalOpen(true)} />

      {/* Inquiry Modal Popup */}
      <InquiryModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}

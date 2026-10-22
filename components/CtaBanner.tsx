'use client';

import React from 'react';
import { ChevronRight, PhoneCall, Sparkles } from 'lucide-react';

interface CtaBannerProps {
  onOpenInquiryModal?: () => void;
}

export default function CtaBanner({ onOpenInquiryModal }: CtaBannerProps) {
  return (
    <section className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 text-white py-8 sm:py-16 relative overflow-hidden">
      {/* Background Decorative Circles */}
      <div className="absolute -left-10 -bottom-10 w-48 h-48 rounded-full bg-white/10 blur-xl pointer-events-none" />
      <div className="absolute -right-10 -top-10 w-64 h-64 rounded-full bg-black/10 blur-xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Headline */}
        <div className="text-center md:text-left space-y-2">
          <h2 className="text-xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-snug">
            깨끗한 공간의 시작,<br className="sm:hidden" /> 지금 바로 상담받아 보세요!
          </h2>
          <p className="text-xs sm:text-base text-white/90 font-medium leading-relaxed">
            청소 전문가가 직접 방문하여<br className="sm:hidden" /> 현장 무료 진단 및 맞춤 견적을 제시해 드립니다.
          </p>
        </div>

        {/* Right Action Button */}
        <div className="shrink-0">
          <a
            href="tel:1666-8162"
            className="bg-white text-[#2563EB] hover:bg-gray-100 text-base sm:text-lg font-extrabold px-8 py-4 rounded-full transition-all duration-200 shadow-xl hover:shadow-2xl flex items-center space-x-2 active:scale-95 group"
          >
            <PhoneCall className="w-5 h-5 text-[#2563EB]" />
            <span>전화 연결하기</span>
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

      </div>
    </section>
  );
}

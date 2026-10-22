'use client';

import React from 'react';
import { ArrowRight, PhoneCall } from 'lucide-react';

interface HeroProps {
  onOpenInquiryModal?: () => void;
}

export default function Hero({ onOpenInquiryModal }: HeroProps) {
  return (
    <section className="relative w-full bg-white text-gray-900 overflow-hidden min-h-[520px] sm:min-h-[600px] flex items-center justify-center">
      {/* Background Image: Mobile (mhbg-1.webp) & Desktop (herobg.webp) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Mobile Background */}
        <img
          src="/images/mhbg-1.webp"
          alt="Cleaning Service Background Mobile"
          className="block sm:hidden w-full h-full object-cover object-center opacity-95"
          referrerPolicy="no-referrer"
        />
        {/* Desktop Background */}
        <img
          src="/images/herobg.webp"
          alt="Cleaning Service Background Desktop"
          className="hidden sm:block w-full h-full object-cover object-center opacity-90"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-10 sm:py-24">
        
        {/* Top subtitle text */}
        <p className="text-lg sm:text-3xl mb-3 sm:mb-4 tracking-normal">
          <span className="font-extrabold text-gray-900">모든 사업장 청소</span>
        </p>

        {/* Main Title matching reference layout */}
        <h1 className="text-3xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-snug sm:leading-tight mb-5 sm:mb-6 text-gray-900 break-keep">
          <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 bg-clip-text text-transparent">홈밸런스</span>로 <br />
          청소 <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 bg-clip-text text-transparent">밸런스</span> 딱 맞추세요!
        </h1>

        {/* Decorative banner subtext matching user image */}
        <div className="flex items-center justify-center gap-2 sm:gap-4 mb-8 sm:mb-10 max-w-md sm:max-w-lg mx-auto px-2">
          <div className="flex items-center flex-1">
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#2563EB] rounded-full shrink-0" />
            <div className="h-[2px] bg-[#2563EB] w-full" />
          </div>
          <span className="text-sm sm:text-lg font-bold text-gray-800 whitespace-nowrap px-1">
            무료상담 간편하게 받아보세요!
          </span>
          <div className="flex items-center flex-1">
            <div className="h-[2px] bg-[#2563EB] w-full" />
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#2563EB] rounded-full shrink-0" />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-md mx-auto">
          <a
            href="tel:1666-8162"
            className="w-full sm:w-auto bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-base font-bold px-8 py-4 rounded-full transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2 active:scale-98"
          >
            <PhoneCall className="w-5 h-5" />
            <span>전화 상담 연결하기</span>
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>

      </div>
    </section>
  );
}

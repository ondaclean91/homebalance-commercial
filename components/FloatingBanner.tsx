'use client';

import React from 'react';
import { Phone, Sparkles } from 'lucide-react';

interface FloatingBannerProps {
  onOpenInquiryModal?: () => void;
}

export default function FloatingBanner({ onOpenInquiryModal }: FloatingBannerProps) {
  return (
    <div className="fixed bottom-3 sm:bottom-4 left-3 right-3 sm:left-6 sm:right-6 max-w-6xl mx-auto z-40 bg-sky-100/75 backdrop-blur-md border border-sky-300/80 rounded-full text-gray-900 shadow-xl transition-all duration-300 overflow-hidden">
      <div className="px-3.5 py-2.5 sm:px-7 sm:py-3.5 flex items-center justify-between gap-2 sm:gap-6">
        
        {/* Mobile Left Text: 맞춤 정기청소 서비스 */}
        <div className="block sm:hidden min-w-0 flex-1 text-center">
          <p className="text-sm sm:text-lg font-black text-[#2563EB] sm:text-gray-900 truncate">
            맞춤 정기청소 서비스
          </p>
        </div>

        {/* Desktop Left: Headline & Key benefit */}
        <div className="hidden sm:flex items-center space-x-3.5 min-w-0">
          <div className="flex items-center justify-start h-8 sm:h-9 shrink-0">
            <img
              src="/images/hblogo.webp"
              alt="주식회사 홈밸런스"
              className="h-full w-auto object-contain"
            />
          </div>
          <div className="flex items-center space-x-2.5 truncate">
            <p className="text-xl sm:text-2xl font-black tracking-tight text-gray-900 truncate flex items-center gap-1.5 sm:gap-2">
              <Phone className="w-6 h-6 sm:w-7 sm:h-7 text-[#2563EB] fill-[#2563EB] shrink-0" />
              <span>
                전화 문의:{" "}
                <a
                  href="tel:1666-8162"
                  className="text-[#2563EB] hover:text-[#1D4ED8] transition-colors"
                >
                  1666-8162
                </a>
              </span>
            </p>
            <span className="hidden sm:inline text-base sm:text-lg text-gray-800 font-extrabold truncate shrink-0">
              | 일회성 대청소·정기 청소
            </span>
          </div>
        </div>

        {/* Right: Quick Buttons (Inquiry & Phone Call) */}
        <div className="flex items-center justify-end shrink-0 gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              if (onOpenInquiryModal) {
                onOpenInquiryModal();
              } else {
                const el = document.getElementById('inquiry-form');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center justify-center space-x-1 px-3 py-2 sm:px-4 sm:py-2.5 rounded-full bg-white hover:bg-gray-50 text-[#2563EB] border border-[#2563EB] text-xs sm:text-sm font-extrabold shadow-sm hover:shadow transition-all duration-200 cursor-pointer active:scale-95 shrink-0"
            title="견적 문의 신청"
          >
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>견적문의</span>
          </button>
          <a
            href="tel:1666-8162"
            className="inline-flex items-center justify-center space-x-1 px-3 py-2 sm:px-4 sm:py-2.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-extrabold shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer active:scale-95 shrink-0"
            title="전화 상담 연결"
          >
            <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
            <span>전화상담</span>
          </a>
        </div>

      </div>
    </div>
  );
}

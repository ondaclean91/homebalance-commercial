'use client';

import React, { useState } from 'react';
import { Sparkles, PhoneCall, Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onOpenInquiryModal?: () => void;
  onOpenLookupModal?: () => void;
}

export default function Navbar({ onOpenInquiryModal, onOpenLookupModal }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/75 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-2 sm:py-2.5">
          
          {/* Logo */}
          <div className="flex items-center">
            <a href="#" className="flex items-center py-1 group">
              <img
                src="/images/hblogo.webp"
                alt="홈밸런스"
                className="h-9 sm:h-11 lg:h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
              />
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center justify-center space-x-7 text-[15px] font-bold text-gray-800 text-center">
            <button 
              onClick={() => scrollToSection('services')} 
              className="cursor-pointer hover:text-[#2563EB] transition-colors py-2"
            >
              서비스 소개
            </button>
            <button 
              onClick={() => scrollToSection('process')} 
              className="cursor-pointer hover:text-[#2563EB] transition-colors py-2"
            >
              진행 프로세스
            </button>
            <button 
              onClick={() => scrollToSection('insights')} 
              className="cursor-pointer hover:text-[#2563EB] transition-colors py-2"
            >
              청소 진행 이유
            </button>
            <button 
              onClick={() => scrollToSection('coverage')} 
              className="cursor-pointer hover:text-[#2563EB] transition-colors py-2"
            >
              서비스 지역
            </button>
            <button 
              onClick={() => scrollToSection('reviews')} 
              className="cursor-pointer hover:text-[#2563EB] transition-colors py-2"
            >
              고객 후기
            </button>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center">
            <a
              href="tel:1666-8162"
              className="text-sm font-extrabold text-[#2563EB] hover:text-[#1D4ED8] transition-colors flex items-center mr-5 tracking-tight"
            >
              <span>1666-8162</span>
            </a>
            <a
              href="tel:1666-8162"
              className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-full transition-all duration-200 shadow-sm hover:shadow flex items-center space-x-2 active:scale-95"
            >
              <PhoneCall className="w-4 h-4" />
              <span>전화 상담</span>
            </a>
          </div>

          {/* Mobile Right Actions: Phone Number + Phone Button + Hamburger Menu Toggle */}
          <div className="flex md:hidden items-center space-x-2">
            <a
              href="tel:1666-8162"
              className="text-xs font-bold text-[#2563EB] hover:text-[#1D4ED8] tracking-tight mr-2.5"
            >
              1666-8162
            </a>
            <a
              href="tel:1666-8162"
              className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold px-2.5 py-1.5 rounded-full flex items-center space-x-1 active:scale-95 shadow-xs"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>전화상담</span>
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-gray-700 hover:text-[#2563EB] hover:bg-blue-50 rounded-lg transition-colors focus:outline-none"
              aria-label="전체 메뉴 열기"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-900" />
              ) : (
                <Menu className="w-6 h-6 text-gray-900" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer / Modal */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 shadow-xl px-5 pt-3 pb-6 animate-in slide-in-from-top duration-200">
          <div className="text-xs font-bold text-gray-400 mb-2 px-1">전체 메뉴</div>
          <div className="grid grid-cols-2 gap-2 mb-4">
            <button
              onClick={() => scrollToSection('services')}
              className="flex items-center justify-between p-3 rounded-xl bg-gray-50 hover:bg-blue-50 text-left text-sm font-bold text-gray-800 hover:text-[#2563EB] transition-colors"
            >
              <span>서비스 소개</span>
              <span className="text-xs text-blue-500 font-normal">바로가기</span>
            </button>
            <button
              onClick={() => scrollToSection('process')}
              className="flex items-center justify-between p-3 rounded-xl bg-gray-50 hover:bg-blue-50 text-left text-sm font-bold text-gray-800 hover:text-[#2563EB] transition-colors"
            >
              <span>진행 프로세스</span>
              <span className="text-xs text-blue-500 font-normal">바로가기</span>
            </button>
            <button
              onClick={() => scrollToSection('insights')}
              className="flex items-center justify-between p-3 rounded-xl bg-gray-50 hover:bg-blue-50 text-left text-sm font-bold text-gray-800 hover:text-[#2563EB] transition-colors"
            >
              <span>정기관리 특장점</span>
              <span className="text-xs text-blue-500 font-normal">바로가기</span>
            </button>
            <button
              onClick={() => scrollToSection('coverage')}
              className="flex items-center justify-between p-3 rounded-xl bg-gray-50 hover:bg-blue-50 text-left text-sm font-bold text-gray-800 hover:text-[#2563EB] transition-colors"
            >
              <span>서비스 지역</span>
              <span className="text-xs text-blue-500 font-normal">바로가기</span>
            </button>
            <button
              onClick={() => scrollToSection('reviews')}
              className="col-span-2 flex items-center justify-between p-3 rounded-xl bg-gray-50 hover:bg-blue-50 text-left text-sm font-bold text-gray-800 hover:text-[#2563EB] transition-colors"
            >
              <span>고객 후기</span>
              <span className="text-xs text-blue-500 font-normal">바로가기</span>
            </button>
          </div>
          
          <div className="pt-3 border-t border-gray-100 flex flex-col space-y-2">
            {onOpenLookupModal && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenLookupModal();
                }}
                className="w-full text-center py-2.5 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              >
                문의 내역 조회
              </button>
            )}
            <a
              href="tel:1666-8162"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 text-sm font-bold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl flex items-center justify-center space-x-1.5 shadow-sm"
            >
              <PhoneCall className="w-4 h-4" />
              <span>전화 상담 (1666-8162)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

'use client';

import React from 'react';
import { Phone, Mail, MapPin, Shield, Instagram, MessageCircle, Globe } from 'lucide-react';

interface FooterProps {
  onOpenLookupModal?: () => void;
  onOpenInquiryModal?: () => void;
}

export default function Footer({ onOpenLookupModal, onOpenInquiryModal }: FooterProps) {
  return (
    <footer className="-mt-[34px] bg-gray-900 text-gray-400 py-16 text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Combined Logo & Company Info Area */}
        <div className="space-y-6">
          {/* Logo */}
          <a href="#" className="inline-flex items-center group">
            <img
              src="/images/hblogo.webp"
              alt="주식회사 홈밸런스"
              className="h-10 sm:h-12 w-auto object-contain filter brightness-0 invert opacity-90 hover:opacity-100 transition-opacity ml-[-6px]"
            />
          </a>

          {/* Customer Service & 3 Icon Slots */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start text-gray-400 leading-relaxed">
            {/* Customer Center (First) */}
            <div className="md:-mt-[1px]">
              <h4 className="text-white font-bold mb-2 text-sm">고객센터</h4>
              <a href="tel:1666-8162" className="text-xl font-black text-[#2563EB] hover:underline mb-1 block">
                1666-8162
              </a>
              <p className="text-[11px] text-gray-400">24시간 상담 가능</p>
            </div>

            {/* 3 Icon Slots (Far Right) */}
            <div className="flex items-center space-x-3 md:justify-end md:pt-1">
              <a
                href="http://pf.kakao.com/_IiRmX/chat"
                target="_blank"
                rel="noopener noreferrer"
                title="카카오톡 채널 상담"
                className="w-11 h-11 rounded-xl bg-gray-800/90 hover:opacity-90 flex items-center justify-center border border-gray-700/70 transition-all duration-200 group shadow-xs cursor-pointer p-0 overflow-hidden"
              >
                <img
                  src="/images/kakao.webp"
                  alt="카카오톡"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
              </a>
              <a
                href="https://talk.naver.com/profile/w2lx9jq"
                target="_blank"
                rel="noopener noreferrer"
                title="네이버 톡톡 상담"
                className="w-11 h-11 rounded-xl bg-gray-800/90 hover:opacity-90 flex items-center justify-center border border-gray-700/70 transition-all duration-200 group shadow-xs cursor-pointer p-0 overflow-hidden"
              >
                <img
                  src="/images/talk.webp"
                  alt="네이버 톡톡"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
              </a>
              <a
                href="https://blog.naver.com/qwema14/"
                target="_blank"
                rel="noopener noreferrer"
                title="공식 블로그"
                className="w-11 h-11 rounded-xl bg-gray-800/90 hover:opacity-90 flex items-center justify-center border border-gray-700/70 transition-all duration-200 group shadow-xs cursor-pointer p-0 overflow-hidden"
              >
                <img
                  src="/images/blog.webp"
                  alt="네이버 블로그"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Links & Copyright */}
        <div className="pt-8 border-t border-gray-800/80 flex flex-col items-start justify-between gap-4 text-[11px] text-gray-400">
          <div className="flex space-x-4">
            <span className="text-gray-300 font-bold hover:underline cursor-pointer">개인정보처리방침</span>
            <span>|</span>
            <span className="hover:underline cursor-pointer">이용약관</span>
            <span>|</span>
            <span className="hover:underline cursor-pointer">윤리 신고 센터</span>
          </div>

          {/* Business Info */}
          <div className="space-y-1.5 text-gray-400 leading-relaxed text-[11px]">
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              <span><strong className="text-gray-300 font-medium">상호명(법인명):</strong> 주식회사 홈밸런스</span>
              <span><strong className="text-gray-300 font-medium">대표자 성명:</strong> 정석환, 오형석</span>
              <span><strong className="text-gray-300 font-medium">사업자등록번호:</strong> 380-81-03372</span>
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              <span><strong className="text-gray-300 font-medium">사업장 소재지:</strong> 서울특별시 강북구 노해로 11, 9층 901호</span>
              <span><strong className="text-gray-300 font-medium">연락처:</strong> 1666-8162</span>
            </div>
          </div>

          <p className="text-gray-500 pt-2">Copyright © 주식회사 홈밸런스 All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
}

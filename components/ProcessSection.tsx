'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

export default function ProcessSection() {
  const steps = [
    {
      step: 'STEP 1',
      title: '간편 무료 상담 신청',
      desc: '문의 접수 후 담당 전문가와의 유선 상담을 통해 꼼꼼한 맞춤 상담을 진행합니다.',
      image: '/images/s-1.webp',
    },
    {
      step: 'STEP 2',
      title: '사진 or 방문 견적',
      desc: '현장 방문 또는 사진 확인을 통해 공간별 정확하고 투명한 견적을 산출합니다.',
      image: '/images/s-2.webp',
    },
    {
      step: 'STEP 3',
      title: '계약 진행',
      desc: '청소 범위, 방문 주기 및 상세 조건을 확인한 후 투명하게 계약을 체결합니다.',
      image: '/images/s-3.webp',
    },
    {
      step: 'STEP 4',
      title: '직영 프로 투입 및 정기관리 시행',
      desc: '검증된 직영 마스터와 전용 장비가 투입되어 체계적인 정밀 케어를 시행합니다.',
      image: '/images/s-4.webp',
    },
    {
      step: 'STEP 5',
      title: '사후 관리',
      desc: '작업 완료 후 품질 검수, 지속적인 모니터링 및 안심 A/S를 지원합니다.',
      image: '/images/s-5.webp',
    },
  ];

  return (
    <section id="process" className="py-10 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-snug">
            꼼꼼한 <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 bg-clip-text text-transparent">프로세스</span>,<br className="sm:hidden" /> 안심하고 맡기세요!
          </h2>
          <p className="mt-2 text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
            체계적인 5단계 스텝으로 처음부터 끝까지<br className="sm:hidden" /> 투명하게 진행됩니다.
          </p>
        </div>

        {/* 5 Step Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {steps.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.12, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="relative flex flex-col group cursor-pointer"
            >
              <div className="bg-white rounded-2xl border border-gray-200/80 shadow-xs hover:shadow-md hover:border-blue-200 transition-all duration-300 ease-out overflow-hidden flex flex-col h-full">
                {/* Image Container */}
                <div className="relative w-full h-36 sm:h-40 overflow-hidden bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500 ease-out"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Text Content Below Image */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-start">
                  <span className="text-xs font-bold text-[#2563EB] tracking-wider uppercase block mb-1 group-hover:translate-x-0.5 transition-transform duration-300 ease-out">
                    {item.step}
                  </span>
                  <h3 className="text-base font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300 mb-1.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>

              {/* Chevron Right Arrow between steps */}
              {idx < steps.length - 1 && (
                <div className="hidden lg:flex absolute -right-3.5 sm:-right-4.5 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white border border-gray-200 shadow-sm items-center justify-center text-[#2563EB]">
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Diagram Section matching reference image */}
        <div className="mt-16 sm:mt-20 pt-12 sm:pt-16">
          {/* Pentagon Strength Diagram */}
          <div className="relative max-w-6xl mx-auto py-4 sm:py-8 px-0 sm:px-2 flex justify-center items-center overflow-visible">
            <svg
              viewBox="-20 -20 580 495"
              className="w-full max-w-[960px] h-auto overflow-visible select-none origin-center my-2 sm:my-0 scale-110 sm:scale-100"
              style={{ width: '100%', maxWidth: '960px' }}
            >
              {/* Center Text */}
              <motion.g
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ scale: 1.04, transition: { duration: 0.3, ease: 'easeOut' } }}
                style={{ transformOrigin: '270px 209px' }}
                className="cursor-default"
              >
                <text x="270" y="196" textAnchor="middle" className="fill-[#1E325C]" style={{ fontSize: '22px', fontWeight: 800 }}>
                  <tspan fill="#2563EB">홈밸런스</tspan>의 자랑
                </text>
                <text x="270" y="222" textAnchor="middle" className="fill-[#8A99AD]" style={{ fontSize: '14px', fontWeight: 500 }}>
                  믿음으로 보답합니다.
                </text>
              </motion.g>

              {/* Circular Connecting Line (Fixed Center, Gentle Fade In) */}
              <motion.circle
                cx="270"
                cy="214"
                r="172"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="1.5"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: '270px 214px' }}
              />

              {/* 5 Nodes - Image on top, text centered below */}
              {/* Node 1: Top (직영체제 서비스) */}
              <motion.g
                initial={{ opacity: 0, y: 60, scale: 0.75 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{
                  scale: 1.06,
                  y: -4,
                  transition: { duration: 0.35, ease: [0.25, 1, 0.5, 1] }
                }}
                style={{ transformOrigin: '270px 45px' }}
                className="cursor-pointer group"
              >
                <image
                  href="/images/d-1.png"
                  x="225"
                  y="0"
                  width="90"
                  height="90"
                  preserveAspectRatio="xMidYMid meet"
                  className="transition-all duration-300 ease-out group-hover:drop-shadow-[0_8px_16px_rgba(37,99,235,0.2)]"
                />
                <text
                  x="270"
                  y="115"
                  textAnchor="middle"
                  className="fill-[#1E325C] group-hover:fill-[#2563EB] transition-colors duration-300 ease-out"
                  style={{ fontSize: '16px', fontWeight: 800 }}
                >
                  직영체제 서비스
                </text>
              </motion.g>

              {/* Node 2: Top Right (배상책임보험) */}
              <motion.g
                initial={{ opacity: 0, y: 60, scale: 0.75 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{
                  scale: 1.06,
                  y: -4,
                  transition: { duration: 0.35, ease: [0.25, 1, 0.5, 1] }
                }}
                style={{ transformOrigin: '440px 160px' }}
                className="cursor-pointer group"
              >
                <image
                  href="/images/d-2.png"
                  x="395"
                  y="115"
                  width="90"
                  height="90"
                  preserveAspectRatio="xMidYMid meet"
                  className="transition-all duration-300 ease-out group-hover:drop-shadow-[0_8px_16px_rgba(37,99,235,0.2)]"
                />
                <text
                  x="440"
                  y="232"
                  textAnchor="middle"
                  className="fill-[#1E325C] group-hover:fill-[#2563EB] transition-colors duration-300 ease-out"
                  style={{ fontSize: '16px', fontWeight: 800 }}
                >
                  배상책임보험
                </text>
              </motion.g>

              {/* Node 3: Bottom Right (24시간 무료 상담) */}
              <motion.g
                initial={{ opacity: 0, y: 60, scale: 0.75 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{
                  scale: 1.06,
                  y: -4,
                  transition: { duration: 0.35, ease: [0.25, 1, 0.5, 1] }
                }}
                style={{ transformOrigin: '375px 365px' }}
                className="cursor-pointer group"
              >
                <image
                  href="/images/d-3.png"
                  x="330"
                  y="320"
                  width="90"
                  height="90"
                  preserveAspectRatio="xMidYMid meet"
                  className="transition-all duration-300 ease-out group-hover:drop-shadow-[0_8px_16px_rgba(37,99,235,0.2)]"
                />
                <text
                  x="375"
                  y="435"
                  textAnchor="middle"
                  className="fill-[#1E325C] group-hover:fill-[#2563EB] transition-colors duration-300 ease-out"
                  style={{ fontSize: '16px', fontWeight: 800 }}
                >
                  24시간 무료 상담
                </text>
              </motion.g>

              {/* Node 4: Bottom Left (고객 만족 소비자 선호도 1위) */}
              <motion.g
                initial={{ opacity: 0, y: 60, scale: 0.75 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85, delay: 0.46, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{
                  scale: 1.06,
                  y: -4,
                  transition: { duration: 0.35, ease: [0.25, 1, 0.5, 1] }
                }}
                style={{ transformOrigin: '165px 365px' }}
                className="cursor-pointer group"
              >
                <image
                  href="/images/d-4.png"
                  x="120"
                  y="320"
                  width="90"
                  height="90"
                  preserveAspectRatio="xMidYMid meet"
                  className="transition-all duration-300 ease-out group-hover:drop-shadow-[0_8px_16px_rgba(37,99,235,0.2)]"
                />
                <text
                  x="165"
                  y="435"
                  textAnchor="middle"
                  className="fill-[#1E325C] group-hover:fill-[#2563EB] transition-colors duration-300 ease-out"
                  style={{ fontSize: '15px', fontWeight: 800 }}
                >
                  고객 만족
                </text>
                <text
                  x="165"
                  y="455"
                  textAnchor="middle"
                  className="fill-[#1E325C] group-hover:fill-[#2563EB] transition-colors duration-300 ease-out"
                  style={{ fontSize: '15px', fontWeight: 800 }}
                >
                  소비자 선호도 1위
                </text>
              </motion.g>

              {/* Node 5: Top Left (브랜드 대상 5년 연속 수상) */}
              <motion.g
                initial={{ opacity: 0, y: 60, scale: 0.75 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85, delay: 0.58, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{
                  scale: 1.06,
                  y: -4,
                  transition: { duration: 0.35, ease: [0.25, 1, 0.5, 1] }
                }}
                style={{ transformOrigin: '100px 160px' }}
                className="cursor-pointer group"
              >
                <image
                  href="/images/d-5.png"
                  x="55"
                  y="115"
                  width="90"
                  height="90"
                  preserveAspectRatio="xMidYMid meet"
                  className="transition-all duration-300 ease-out group-hover:drop-shadow-[0_8px_16px_rgba(37,99,235,0.2)]"
                />
                <text
                  x="100"
                  y="230"
                  textAnchor="middle"
                  className="fill-[#1E325C] group-hover:fill-[#2563EB] transition-colors duration-300 ease-out"
                  style={{ fontSize: '15px', fontWeight: 800 }}
                >
                  브랜드 대상
                </text>
                <text
                  x="100"
                  y="250"
                  textAnchor="middle"
                  className="fill-[#1E325C] group-hover:fill-[#2563EB] transition-colors duration-300 ease-out"
                  style={{ fontSize: '15px', fontWeight: 800 }}
                >
                  5년 연속 수상
                </text>
              </motion.g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

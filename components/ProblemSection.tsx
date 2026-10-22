'use client';

import React from 'react';
import { motion } from 'motion/react';

export default function ProblemSection() {
  const steps = [
    {
      num: '01',
      title: '고객 문의 상담',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
      desc1: '전화 및 온라인으로',
      desc2: '맞춤 청소 상담 진행',
    },
    {
      num: '02',
      title: '사진 or 방문 견적',
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80',
      desc1: '공간 확인 및 현장 방문',
      desc2: '투명한 맞춤 견적 안내',
    },
    {
      num: '03',
      title: '계약 진행',
      image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80',
      desc1: '청소 범위 및 일정 확정',
      desc2: '정식 정기 계약 체결',
    },
    {
      num: '04',
      title: '직영 프로 투입 및\n정기관리 시행',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
      desc1: '전문 직영팀 배치 후',
      desc2: '약정된 정기 케어 시행',
    },
    {
      num: '05',
      title: '사후관리',
      image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=600&q=80',
      desc1: '청소 후 만족도 점검',
      desc2: '지속적인 피드백 및 관리',
    },
  ];

  return (
    <section id="problem" className="py-12 sm:py-20 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-snug">
            시공 작업 절차
          </h2>
          <p className="mt-2 text-sm sm:text-base text-gray-600 font-medium">
            상담부터 사후관리까지 꼼꼼한 절차로 대신 해결해드립니다.
          </p>
        </div>

        {/* Process Flow Diagram Container */}
        <div className="relative">
          
          {/* Blue Background Ribbon (Full Width Desktop) */}
          <div className="hidden lg:block absolute top-[90px] -left-[100vw] -right-[100vw] h-24 bg-[#2563EB] z-0" />

          {/* Cards Grid */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-3 items-stretch">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="flex flex-col items-center group w-full"
              >
                {/* Slanted Parallelogram Card Wrapper with Realistic 3D Directional Shadow */}
                <div className="w-full filter drop-shadow-[-8px_22px_18px_rgba(0,0,0,0.28)] drop-shadow-[0_8px_12px_rgba(0,0,0,0.15)] hover:drop-shadow-[-12px_28px_24px_rgba(0,0,0,0.38)] transition-all duration-300 transform hover:-translate-y-2">
                  <div 
                    className="w-full bg-white overflow-hidden border border-gray-200/90 flex flex-col relative"
                    style={{
                      clipPath: 'polygon(16% 0, 100% 0, 84% 100%, 0% 100%)',
                    }}
                  >
                    {/* Top edge light highlight for 3D bevel effect */}
                    <div className="absolute top-0 inset-x-0 h-1 bg-white/70 z-20" />

                    {/* Image Part with white margin framing */}
                    <div className="p-2 sm:p-2.5 pt-2.5 sm:pt-3 bg-white">
                      <div className="relative h-32 sm:h-36 w-full overflow-hidden bg-gray-100 border border-gray-100">
                        <img
                          src={step.image}
                          alt={step.title}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        {/* Subtle top/bottom image gradient for 3D depth */}
                        <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/10 pointer-events-none" />
                      </div>
                    </div>

                    {/* Title & Description Box Part */}
                    <div className="bg-white px-3 py-3 sm:py-4 text-center flex flex-col items-center justify-center h-28 sm:h-32 shrink-0 border-t border-gray-100 relative">
                      <h3 className="text-xs sm:text-sm font-extrabold text-gray-900 leading-snug whitespace-pre-line mb-1.5">
                        {step.title}
                      </h3>
                      <div className="text-[11px] sm:text-xs text-gray-600 font-medium leading-tight">
                        <p className="whitespace-nowrap">{step.desc1}</p>
                        <p className="whitespace-nowrap">{step.desc2}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}


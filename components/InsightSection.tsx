'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Sparkles, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function InsightSection() {
  const reasons = [
    {
      icon: Briefcase,
      title: "업무 능률 향상",
      subtitle: "직원들의 청소 부담 완전 해소",
      description: "직원들이 번거로운 청소 작업과 스트레스에서 벗어나 본연의 핵심 업무에만 집중할 수 있어 조직 전체의 생산성이 높아집니다.",
      points: ["청소 로테이션 및 관리 스트레스 Zero", "업무 몰입도 및 직원 만족도 상승"],
      badge: "REASON 01"
    },
    {
      icon: Sparkles,
      title: "기업 이미지, 고객 신뢰도 상승",
      subtitle: "첫인상을 결정하는 청결한 공간",
      description: "사무실, 매장, 학원 등 방문객과 외부 고객에게 항상 깨끗하고 위생적인 환경을 제공하여 높은 브랜드 신뢰도를 형성합니다.",
      points: ["방문객 맞춤 쾌적한 공간 상태 유지", "기업 브랜드 신뢰도 상승 효과"],
      badge: "REASON 02"
    },
    {
      icon: ShieldCheck,
      title: "직원 건강 보호",
      subtitle: "유해 미세먼지와 세균·바이러스 차단",
      description: "사무실 및 밀폐된 공간에 쌓이는 먼지, 곰팡이, 미세오염은 직원들의 알레르기와 호흡기 질환, 피로 유발의 주요 원인입니다. 정기적인 위생 케어로 건강한 근무 환경을 만듭니다.",
      points: ["미세먼지·알레르기 유발 물질 사전 차단", "쾌적한 실내 공기질 유지로 건강 문제 예방"],
      badge: "REASON 03"
    }
  ];

  return (
    <section id="insights" className="py-12 sm:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center sm:text-left max-w-2xl mx-auto sm:mx-0 mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight leading-snug">
            <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 bg-clip-text text-transparent">청소</span>를 전문가에게 맡겨야 하는 이유
          </h2>
          <p className="mt-3 text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
            반복되는 청소 고민에서 벗어나, 청결한 환경으로 탈바꿈하세요.
          </p>
        </div>

        {/* 3 Grid of Reasons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {reasons.map((item, idx) => {
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
                  className="bg-white rounded-2xl p-6 shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold text-gray-900 leading-snug group-hover:text-[#2563EB] transition-colors mb-4">
                      {item.title}
                    </h3>
                  </div>

                  <div className="pt-4 border-t border-gray-100 space-y-2.5">
                    {item.points.map((pt, pIdx) => (
                      <div key={pIdx} className="flex items-start text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-gray-900 mr-2.5 mt-2 shrink-0" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

        {/* Feature Highlight Banner Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mt-8 sm:mt-12 bg-white rounded-2xl p-6 sm:p-10 shadow-xs border-0 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center"
        >
          <div className="rounded-xl overflow-hidden shadow-sm h-48 sm:h-64 relative">
            <img
              src="/images/c-1.webp"
              alt="Expert Regular Cleaning Solution"
              className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="space-y-3 sm:space-y-4 text-left">
            <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900 leading-snug">
              단순 청소를 넘어 <br />
              <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 bg-clip-text text-transparent">공간의 가치를 높이는 관리</span>
            </h3>
            <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
              홈밸런스는 맞춤 청소 스케줄을 제공합니다. 공간 특성에 맞춘 케어로 쾌적한 업무 환경을 약속드립니다.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}


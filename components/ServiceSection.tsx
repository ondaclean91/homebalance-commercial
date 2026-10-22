'use client';

import React from 'react';
import { motion } from 'motion/react';

interface ServiceSectionProps {
  onOpenInquiryModal?: () => void;
}

export default function ServiceSection({ onOpenInquiryModal }: ServiceSectionProps) {
  const services = [
    {
      title: "정기청소·일회성 대청소",
      image: "/images/b-3.webp",
      points: [
        "주 N회/일일 맞춤 방문 정기 위생 관리",
        "연중 행사, 위생 점검 등 필요 시 단발성 케어"
      ]
    },
    {
      title: "사무실 청소",
      image: "/images/b-1.webp",
      points: [
        "개인 책상, 공용구역 먼지 및 바닥 청소",
        "쓰레기 수거 및 재활용품 분리수거 관리"
      ]
    },
    {
      title: "병원 청소",
      image: "/images/b-2.webp",
      points: [
        "대기실, 진료실 바닥 및 집기 청결 유지",
        "문손잡이, 수전 등 접촉 부위 살균·소독"
      ]
    },
    {
      title: "상가 청소",
      image: "/images/b-4.webp",
      points: [
        "홀 바닥, 쇼케이스, 출입문 손자국 제거",
        "주방 기름때, 화장실 물때 및 악취 관리"
      ]
    },
    {
      title: "준공 청소",
      image: "/images/b-5.webp",
      points: [
        "공사 후 남아있는 시멘트 가루, 톱밥 분진 흡입",
        "창틀, 바닥, 엘리베이터 보양 비닐·테이프 제거"
      ]
    },
    {
      title: "공장 청소",
      image: "/images/b-6.webp",
      points: [
        "작업장 바닥 찌든 기름때 및 산업 분진 세척",
        "천장 프레임, 배관, 조명 상부 먼지 제거"
      ]
    },
    {
      title: "유리창 청소",
      image: "/images/b-7.webp",
      points: [
        "실내 유리 손자국 및 창틀 틈새 먼지 세척",
        "외부 유리창 물때, 미세먼지 전문 장비 세척"
      ]
    },
    {
      title: "바닥 청소",
      image: "/images/b-8.webp",
      points: [
        "찌든 때 및 변색된 구 왁스 층 완전 박리",
        "고품질 왁스 코팅으로 광택 복원 및 바닥 보호"
      ]
    },
    {
      title: "입주 청소",
      image: "/images/b-9.webp",
      points: [
        "이전 세입자 묵은 오염 및 스티커 잔여물 제거",
        "창틀, 서랍장, 탕비실 등 입주 전 정밀 위생 처리"
      ]
    }
  ];

  return (
    <section id="services" className="py-12 sm:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-snug">
            필요한 모든 청소,<br className="sm:hidden" /> <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 bg-clip-text text-transparent">홈밸런스</span>에 다 있습니다!
          </h2>
          <p className="mt-3 text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
            고객이 필요한 모든 공간을 청소합니다!
          </p>
        </div>

        {/* Space Cleaning Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="flex flex-col bg-white rounded-2xl shadow-xs border border-gray-100 overflow-hidden group hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image on top */}
              <div className="w-full h-48 sm:h-56 relative overflow-hidden bg-gray-100">
                <img
                  src={service.image}
                  alt={service.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Text below */}
              <div className="p-5 sm:p-6 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <div className="space-y-2 text-xs sm:text-sm text-gray-600">
                    {service.points.map((point, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-gray-900 mt-1.5 shrink-0" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

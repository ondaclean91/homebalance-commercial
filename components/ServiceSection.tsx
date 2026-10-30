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
      image: "/images/b-3.webp"
    },
    {
      title: "사무실 청소",
      image: "/images/b-1.webp"
    },
    {
      title: "병원 청소",
      image: "/images/b-2.webp"
    },
    {
      title: "상가 청소",
      image: "/images/b-4.webp"
    },
    {
      title: "준공 청소",
      image: "/images/b-5.webp"
    },
    {
      title: "공장 청소",
      image: "/images/b-6.webp"
    },
    {
      title: "유리창 청소",
      image: "/images/b-7.webp"
    },
    {
      title: "바닥 청소",
      image: "/images/b-8.webp"
    },
    {
      title: "입주 청소",
      image: "/images/b-9.webp"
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
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-1 text-center">{service.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

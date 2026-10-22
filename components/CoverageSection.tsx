'use client';

import React from 'react';

export default function CoverageSection() {
  return (
    <section id="coverage" className="relative py-10 sm:py-20 bg-white overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-center bg-no-repeat bg-contain sm:bg-[length:100%_auto] opacity-20 pointer-events-none"
        style={{ backgroundImage: "url('/images/bg.png')" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Large Fleet Banner Image & Content */}
        <div className="relative rounded-3xl overflow-hidden max-w-5xl mx-auto bg-transparent">
          
          {/* Text Content: Centered at top on mobile, overlaid on the left on desktop */}
          <div className="sm:absolute sm:inset-0 sm:flex sm:items-center sm:p-12 z-20 mb-6 sm:mb-0">
            <div className="text-center sm:text-left max-w-md mx-auto sm:mx-0 px-4 sm:px-0">
              <h3 className="text-xl sm:text-3xl font-extrabold text-gray-900 mb-2 leading-tight">
                서울, 경기, 인천 어디서든 <br className="sm:hidden" />
                <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 bg-clip-text text-transparent">홈밸런스</span>가 함께합니다!
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 font-semibold">
                신속히 방문 상담 및 서비스를 지원합니다.
              </p>
            </div>
          </div>

          {/* Map Image and Overlay Pins */}
          <div className="relative w-full h-64 sm:h-96 overflow-hidden flex items-center justify-center">
            <div className="relative w-full h-full max-sm:-ml-[112px] sm:w-full transition-all duration-300">
              <img
                src="/images/m-1.png"
                alt="Nationwide Service Vehicle & Professional Team"
                className="w-full h-full object-contain object-center sm:object-right bg-transparent pointer-events-none"
                referrerPolicy="no-referrer"
              />

              {/* Radio Wave Pulse Effects overlayed on Seoul, Incheon, Gyeonggi */}
              <div className="absolute inset-0 pointer-events-none">
                {/* 서울 (Seoul) Ping Point */}
                <div className="absolute top-[48%] right-[22%] sm:top-[47%] sm:right-[19%] lg:right-[16%] flex items-center justify-center">
                  <span className="absolute animate-ping inline-flex h-10 w-10 sm:h-14 sm:w-14 rounded-full bg-blue-500 opacity-60"></span>
                  <span className="absolute animate-pulse inline-flex h-6 w-6 sm:h-8 sm:w-8 rounded-full bg-blue-400 opacity-80"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 sm:h-4 sm:w-4 bg-blue-600 border-2 border-white shadow-md"></span>
                  <span className="absolute top-4 sm:top-5 whitespace-nowrap text-[10px] sm:text-xs font-black text-blue-900 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded-full shadow-xs border border-blue-200">
                    서울
                  </span>
                </div>

                {/* 인천 (Incheon) Ping Point */}
                <div className="absolute top-[49%] right-[38%] sm:top-[48%] sm:right-[32%] lg:right-[28%] flex items-center justify-center">
                  <span className="absolute animate-ping inline-flex h-9 w-9 sm:h-12 sm:w-12 rounded-full bg-cyan-400 opacity-60 [animation-delay:0.3s]"></span>
                  <span className="absolute animate-pulse inline-flex h-5 w-5 sm:h-7 sm:w-7 rounded-full bg-cyan-300 opacity-80"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 bg-cyan-500 border-2 border-white shadow-md"></span>
                  <span className="absolute top-4 sm:top-5 whitespace-nowrap text-[10px] sm:text-xs font-black text-cyan-900 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded-full shadow-xs border border-cyan-200">
                    인천
                  </span>
                </div>

                {/* 경기도 (Gyeonggi-do) Ping Point */}
                <div className="absolute top-[32%] right-[16%] sm:top-[31%] sm:right-[11%] lg:right-[8.5%] flex items-center justify-center">
                  <span className="absolute animate-ping inline-flex h-10 w-10 sm:h-14 sm:w-14 rounded-full bg-sky-500 opacity-60 [animation-delay:0.6s]"></span>
                  <span className="absolute animate-pulse inline-flex h-6 w-6 sm:h-8 sm:w-8 rounded-full bg-sky-400 opacity-80"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 sm:h-4 sm:w-4 bg-sky-600 border-2 border-white shadow-md"></span>
                  <span className="absolute top-4 sm:top-5 whitespace-nowrap text-[10px] sm:text-xs font-black text-sky-900 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded-full shadow-xs border border-sky-200">
                    경기
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

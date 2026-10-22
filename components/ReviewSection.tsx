'use client';

import React from 'react';
import { Star } from 'lucide-react';

export default function ReviewSection() {
  const reviews = [
    {
      id: 1,
      image: '/images/q-1.webp',
      category: '어린이도서관 청소',
      client: '구립 어린이도서관 / 서울 성동구',
      quote: '아이들이 바닥에 뒹굴며 책을 읽는 곳이라 살균과 먼지에 민감했는데, 친환경 케어로 안심하고 쾌적하게 운영 중입니다.',
      author: '도서관 총괄 사서 박○○',
    },
    {
      id: 2,
      image: '/images/q-2.webp',
      category: '의원 청소',
      client: '내과·이비인후과 의원 / 서울 강남구',
      quote: '환자분들이 머무는 대기실과 진료실 위생 관리가 철저해야 하는데, 멸균 소독 장비로 꼼꼼히 관리해 주셔서 신뢰가 높습니다.',
      author: '원장 김○○',
    },
    {
      id: 3,
      image: '/images/q-3.webp',
      category: '사무실 청소',
      client: 'IT 솔루션 기업 / 경기 성남시',
      quote: '임직원 출근 전 새벽 정기 청소로 매일 아침 깨끗한 환경에서 업무를 시작할 수 있어 사내 만족도가 매우 높습니다.',
      author: '경영지원팀 이○○ 팀장',
    },
    {
      id: 4,
      image: '/images/q-4.webp',
      category: '의류 매장 청소',
      client: '패션 플래그십 스토어 / 서울 용산구',
      quote: '쇼룸 유리창 얼룩과 집기 먼지, 바닥 광택까지 디테일하게 신경 써 주셔서 매장 분위기가 항상 고급스럽게 유지됩니다.',
      author: '스토어 매니저 정○○',
    },
    {
      id: 5,
      image: '/images/q-5.webp',
      category: '사무실·화장실 청소',
      client: '마케팅 에이전시 / 서울 마포구',
      quote: '사무실 공간과 공용 화장실 물때, 악취까지 완벽하게 살균 소독 케어해 주셔서 항상 쾌적한 상태가 지속됩니다.',
      author: '총무담당 최○○ 대리',
    },
    {
      id: 6,
      image: '/images/q-6.webp',
      category: '카페 청소',
      client: '대형 베이커리 카페 / 경기 고양시',
      quote: '홀 바닥 오염과 집기 기름때, 틈새 먼지까지 마감 후 깨끗이 청소해 주셔서 다음 날 오픈 준비가 훨씬 수월해졌습니다.',
      author: '카페 대표 한○○',
    },
    {
      id: 7,
      image: '/images/q-7.webp',
      category: '미용 업체 청소',
      client: '프리미엄 헤어살롱 / 서울 서초구',
      quote: '미세한 머리카락 잔여물과 염색약 자국, 샴푸실 바닥 미끄럼까지 완벽 제거해 주셔서 고객 맞이가 든든합니다.',
      author: '살롱 원장 강○○',
    },
    {
      id: 8,
      image: '/images/q-8.webp',
      category: '사무실 탕비실 청소',
      client: '금융 지사 사옥 / 서울 영등포구',
      quote: '커피머신 주변 찌든 때, 싱크대 배수구, 냉장고 내부까지 손이 많이 가는 탕비 공간을 쾌적하고 위생적으로 케어해 줍니다.',
      author: '운영지원부 조○○ 부장',
    },
  ];

  // Duplicate list for seamless infinite right-to-left marquee loop
  const marqueeList = [...reviews, ...reviews, ...reviews];

  return (
    <section id="reviews" className="py-16 sm:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-snug">
            <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 bg-clip-text text-transparent">홈밸런스</span>를 선택한 고객님들의 리얼 후기
          </h2>
          <p className="mt-2 text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
            실제 사무실, 병원, 상가, 학원 고객사에서 검증된 리얼 고객 후기를 확인해보세요.
          </p>
        </div>

      </div>

      {/* Right-to-Left Infinite Scrolling Marquee */}
      <div className="relative w-full overflow-hidden py-4 sm:py-6">
        {/* Left & Right Fade Gradients (Desktop & Tablet only) */}
        <div className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-white/90 via-white/50 to-transparent z-10" />
        <div className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-white/90 via-white/50 to-transparent z-10" />

        {/* Marquee Track */}
        <div className="animate-marquee flex gap-5 px-4">
          {marqueeList.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="w-[290px] sm:w-[330px] min-h-[420px] sm:min-h-[460px] shrink-0 bg-white rounded-2xl border border-gray-200/90 p-2.5 sm:p-3 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                {/* Image Thumbnail */}
                <div className="relative w-full h-44 sm:h-52 rounded-xl overflow-hidden mb-2.5 bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.category}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Category Text (between photo and quote) */}
                <div className="mb-2 flex justify-center">
                  <span className="inline-flex items-center text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-lg tracking-tight">
                    {item.category}
                  </span>
                </div>

                {/* Simplified Review Quote */}
                <div className="px-1">
                  <p className="text-sm sm:text-[15px] text-gray-800 leading-relaxed font-medium mb-2 text-center">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
              </div>

              {/* Author & Client Footer */}
              <div className="pt-2.5 px-1 border-t border-gray-100">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <h4 className="text-xs sm:text-sm font-bold text-gray-900 truncate">
                      {item.author}
                    </h4>
                    <div className="flex items-center space-x-0.5 shrink-0">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-[11px] sm:text-xs text-gray-500 truncate mt-0.5">
                    {item.client}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}



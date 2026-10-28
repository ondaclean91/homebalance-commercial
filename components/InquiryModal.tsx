'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Building2, Phone, MapPin, Send, Loader2 } from 'lucide-react';
import { formatPhoneNumber } from '@/lib/inquiryHandler';

const REGIONS: Record<string, string[]> = {
  '서울특별시': ['강북구', '강남구', '강동구', '강서구', '관악구', '광진구', '구로구', '금천구', '노원구', '도봉구', '동대문구', '동작구', '마포구', '서대문구', '서초구', '성동구', '성북구', '송파구', '양천구', '영등포구', '용산구', '은평구', '종로구', '중구', '중랑구'],
  '부산광역시': ['해운대구', '강서구', '금정구', '기장군', '남구', '동구', '동래구', '부산진구', '북구', '사상구', '사하구', '서구', '수영구', '연제구', '영도구', '중구'],
  '대구광역시': ['중구', '동구', '서구', '남구', '북구', '수성구', '달서구', '달성군', '군위군'],
  '인천광역시': ['중구', '동구', '미추홀구', '연수구', '남동구', '부평구', '계양구', '서구', '강화군', '옹진군'],
  '광주광역시': ['동구', '서구', '남구', '북구', '광산구'],
  '대전광역시': ['동구', '중구', '서구', '유성구', '대덕구'],
  '울산광역시': ['중구', '남구', '동구', '북구', '울주군'],
  '세종특별자치시': ['세종시'],
  '경기도': ['수원시 장안구', '수원시 권선구', '수원시 팔달구', '수원시 영통구', '성남시 수정구', '성남시 중원구', '성남시 분당구', '의정부시', '안양시 만안구', '안양시 동안구', '부천시', '광명시', '평택시', '동두천시', '안산시 상록구', '안산시 단원구', '고양시 덕양구', '고양시 일산동구', '고양시 일산서구', '과천시', '구리시', '남양주시', '오산시', '시흥시', '군포시', '의왕시', '하남시', '용인시 처인구', '용인시 기흥구', '용인시 수지구', '파주시', '이천시', '안성시', '김포시', '화성시', '광주시', '양주시', '포천시', '여주시', '연천군', '가평군', '양평군'],
  '강원특별자치도': ['춘천시', '원주시', '강릉시', '동해시', '태백시', '속초시', '삼척시', '홍천군', '횡성군', '영월군', '평창군', '정선군', '철원군', '화천군', '양구군', '인제군', '고성군', '양양군'],
  '충청북도': ['청주시 상당구', '청주시 서원구', '청주시 흥덕구', '청주시 청원구', '충주시', '제천시', '보은군', '옥천군', '영동군', '증평군', '진천군', '괴산군', '음성군', '단양군'],
  '충청남도': ['천안시 동남구', '천안시 서북구', '공주시', '보령시', '아산시', '서산시', '논산시', '계룡시', '당진시', '금산군', '부여군', '서천군', '청양군', '홍성군', '예산군', '태안군'],
  '전북특별자치도': ['전주시 완산구', '전주시 덕진구', '군산시', '익산시', '정읍시', '남원시', '김제시', '완주군', '진안군', '무주군', '장수군', '임실군', '순창군', '고창군', '부안군'],
  '전라남도': ['목포시', '여수시', '순천시', '나주시', '광양시', '담양군', '곡성군', '구례군', '고흥군', '보성군', '화순군', '장흥군', '강진군', '해남군', '영암군', '무안군', '함평군', '영광군', '장성군', '완도군', '진도군', '신안군'],
  '경상북도': ['포항시 남구', '포항시 북구', '경주시', '김천시', '안동시', '구미시', '영주시', '영천시', '상주시', '문경시', '경산시', '군위군', '의성군', '청송군', '영양군', '영덕군', '청도군', '고령군', '성주군', '칠곡군', '예천군', '봉화군', '울진군', '울릉군'],
  '경상남도': ['창원시 의창구', '창원시 성산구', '창원시 마산합포구', '창원시 마산회원구', '창원시 진해구', '진주시', '통영시', '사천시', '김해시', '밀양시', '거제시', '양산시', '의령군', '함안군', '창녕군', '고성군', '남해군', '하동군', '산청군', '함양군', '거창군', '합천군'],
  '제주특별자치도': ['제주시', '서귀포시']
};

const SPACE_OPTIONS = [
  { label: '사무실', value: 'office' },
  { label: '상가', value: 'store' },
  { label: '병원', value: 'hospital' },
  { label: '학원', value: 'academy' },
];

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InquiryModal({ isOpen, onClose }: InquiryModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    district: '',
    serviceType: '',
    spaceType: '',
    frequency: '',
    notes: '',
    privacyAgreed: false,
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleCityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newCity = e.target.value;
    setFormData({
      ...formData,
      city: newCity,
      district: '',
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.name || !formData.phone || !formData.city || !formData.district) {
      alert('필수 정보를 모두 입력해주세요.');
      return;
    }
    if (!formData.serviceType) {
      alert('서비스 종류를 선택해주세요.');
      return;
    }
    if (!formData.spaceType) {
      alert('공간 형태를 선택해주세요.');
      return;
    }
    if (formData.serviceType === '정기청소' && !formData.frequency) {
      alert('청소 투입 횟수를 선택해주세요.');
      return;
    }
    if (!formData.privacyAgreed) {
      alert('개인정보 수집 및 이용에 동의해주세요.');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        customerName: formData.name,
        phone: formData.phone,
        sido: formData.city,
        sigungu: formData.district,
        serviceType: formData.serviceType === '정기청소' ? 'regular' : 'one_time',
        spaceType: formData.spaceType,
        cleaningFrequency: formData.serviceType === '정기청소' ? formData.frequency : undefined,
        additionalRequests: formData.notes,
        privacyAgreed: formData.privacyAgreed,
      };

      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitted(true);
      } else {
        setErrorMessage(data.error || '견적 문의 접수 중 오류가 발생했습니다.');
        alert(data.error || '견적 문의 접수 중 오류가 발생했습니다.');
      }
    } catch (err: any) {
      setErrorMessage('서버 통신 중 오류가 발생했습니다.');
      alert('서버 통신 중 오류가 발생했습니다.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-gray-100 p-6 sm:p-8 lg:p-10 z-10 my-auto max-h-[90vh] overflow-y-auto"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
              aria-label="닫기"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="text-center max-w-lg mx-auto mb-8">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight leading-snug">
                전문 청소 견적을 <span className="text-[#2563EB]">간편하게</span> 받아보세요
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                아래 양식을 작성해주시면 담당 매니저가 신속하게 맞춤 견적 및 상담을 도와드립니다.
              </p>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10 px-4 bg-blue-50/50 rounded-2xl border border-blue-100"
              >
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-500/30">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">
                  견적 문의가 정상적으로 접수되었습니다!
                </h4>
                <p className="text-gray-600 text-sm max-w-md mx-auto mb-6">
                  선택하신 지역 ({formData.city} {formData.district}) 담당 상담원이 빠른 시간 내에 연락드리겠습니다. 감사합니다.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: '',
                      phone: '',
                      city: '',
                      district: '',
                      serviceType: '',
                      spaceType: '',
                      frequency: '',
                      notes: '',
                      privacyAgreed: false,
                    });
                  }}
                  className="px-6 py-2.5 bg-white border border-gray-300 text-gray-700 font-semibold rounded-xl text-sm hover:bg-gray-50 transition-colors shadow-xs cursor-pointer"
                >
                  추가 문의하기
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {errorMessage && (
                  <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl">
                    {errorMessage}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name / Company */}
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-gray-700 mb-2">
                      이름 (고객사명) <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        required
                        placeholder="예: 홈밸런스 또는 홍길동"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-gray-700 mb-2">
                      연락처 <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                        <Phone className="w-4 h-4" />
                      </div>
                      <input
                        type="tel"
                        required
                        placeholder="예: 010-1234-5678"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: formatPhoneNumber(e.target.value) })}
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Region Selectors */}
                <div>
                  <label className="block text-xs sm:text-sm font-bold text-gray-700 mb-2">
                    지역 선택 (시/도 및 시/군/구) <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <select
                        value={formData.city}
                        onChange={handleCityChange}
                        required
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all appearance-none cursor-pointer"
                      >
                        <option value="" disabled>시/도 선택</option>
                        {Object.keys(REGIONS).map((city) => (
                          <option key={city} value={city}>
                            {city}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <select
                        value={formData.district}
                        onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                        required
                        disabled={!formData.city}
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all appearance-none cursor-pointer disabled:opacity-50"
                      >
                        <option value="" disabled>{formData.city ? '시/군/구 선택' : '시/도를 먼저 선택해주세요'}</option>
                        {(REGIONS[formData.city] || []).map((district) => (
                          <option key={district} value={district}>
                            {district}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Service Type */}
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-gray-700 mb-2">
                      서비스 종류 <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {['정기청소', '일회성 대청소'].map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setFormData({
                            ...formData,
                            serviceType: type,
                            frequency: type === '일회성 대청소' ? '' : formData.frequency
                          })}
                          className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                            formData.serviceType === type
                              ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20'
                              : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Space Type */}
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-gray-700 mb-2">
                      공간 형태 <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {SPACE_OPTIONS.map((space) => (
                        <button
                          key={space.value}
                          type="button"
                          onClick={() => setFormData({ ...formData, spaceType: space.value })}
                          className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                            formData.spaceType === space.value
                              ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20'
                              : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                          }`}
                        >
                          {space.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Cleaning Frequency (Conditional: only when '정기청소' is selected) */}
                <AnimatePresence>
                  {formData.serviceType === '정기청소' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <label className="block text-xs sm:text-sm font-bold text-gray-700 mb-2">
                        청소 투입 횟수 <span className="text-red-500">*</span>
                      </label>
                      <div className="grid grid-cols-3 gap-2 sm:gap-3">
                        {['주 1~3회', '주 5~7회', '월 2회'].map((freq) => (
                          <button
                            key={freq}
                            type="button"
                            onClick={() => setFormData({ ...formData, frequency: freq })}
                            className={`py-3 px-2 sm:px-4 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer text-center ${
                              formData.frequency === freq
                                ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20'
                                : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                            }`}
                          >
                            {freq}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Other Requests / Notes */}
                <div>
                  <label className="block text-xs sm:text-sm font-bold text-gray-700 mb-2">
                    기타 요청사항 <span className="text-gray-400 font-normal">(선택)</span>
                  </label>
                  <div className="relative">
                    <textarea
                      rows={3}
                      maxLength={500}
                      placeholder="예: 특정 구역 집중 청소 등"
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all resize-none"
                    />
                    <div className="absolute bottom-3 right-3 text-xs text-gray-400">
                      <span>{formData.notes.length}</span>/500자
                    </div>
                  </div>
                </div>

                {/* Privacy Agreement Checkbox */}
                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="modal-privacy-agreement"
                    required
                    checked={formData.privacyAgreed}
                    onChange={(e) => setFormData({ ...formData, privacyAgreed: e.target.checked })}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                  />
                  <label htmlFor="modal-privacy-agreement" className="text-xs sm:text-sm text-gray-700 cursor-pointer">
                    <span className="text-red-500 font-bold">[필수]</span> 개인정보 수집 및 이용에 동의합니다.
                  </label>
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold rounded-2xl shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 text-base transition-all transform hover:-translate-y-0.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>접수 처리 중...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>간편 견적 문의 신청하기</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-center text-xs text-gray-500 mt-3">
                  * 입력하신 개인정보는 견적 상담 목적 외에 다른 용도로 사용되지 않습니다.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

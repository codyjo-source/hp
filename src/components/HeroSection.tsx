import { useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { CENTER_INFO } from '../data/centerData';

interface HeroSectionProps {
  onOpenInquiry: () => void;
}

export function HeroSection({ onOpenInquiry }: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="top" className="pt-10 pb-12 sm:pt-14 sm:pb-16 border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#14532D] tracking-wide mb-4">
                <span>구로5동 마을 돌봄</span>
                <span aria-hidden="true" className="mx-2 text-stone-400">
                  ·
                </span>
                <span>지역아동센터</span>
              </p>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-stone-900 leading-[1.22]">
                서로 돕고 함께 나누는
                <br />
                구로푸른학교 지역아동센터
              </h1>

              <p className="mt-5 text-base sm:text-lg text-stone-600 leading-relaxed max-w-xl">
                서울 구로5동 아이들이 방과 후에도 안전하고 따뜻한 울타리 안에서 함께 배우고,
                건강한 식사를 나누며, 내일의 꿈을 키워가는 지역사회 배움터입니다.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenInquiry}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#14532D] hover:bg-[#166534] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
              >
                <span>이용 및 후원 상담하기</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#location"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-stone-800 bg-white border border-stone-300 hover:border-stone-400 hover:bg-stone-50 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
              >
                <MapPin className="w-4 h-4 text-[#14532D]" aria-hidden="true" />
                <span>오시는 길 안내</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="h-full flex flex-col">
              <div className="relative w-full aspect-16/10 lg:aspect-auto lg:h-full min-h-[280px] overflow-hidden rounded-lg border border-stone-200 bg-[#EFECE4]">
                {!imageFailed ? (
                  <img
                    src={CENTER_INFO.heroImage}
                    alt="햇살이 비치는 구로푸른학교 지역아동센터 학습실에서 아이들이 함께 책을 읽고 그림을 그리는 모습"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F3EFE6] to-[#E6E0D3]">
                    <p className="font-serif text-lg font-bold text-stone-800">
                      {CENTER_INFO.fullName}
                    </p>
                    <p className="mt-1 text-sm text-stone-600">{CENTER_INFO.slogan}</p>
                  </div>
                )}
              </div>
              <figcaption className="mt-2.5 text-xs text-stone-500">
                도서 열람과 방과 후 학습, 소그룹 활동이 이루어지는 구로푸른학교 열린 배움 공간
              </figcaption>
            </figure>
          </div>
        </div>

        <div
          aria-label="센터 기본 운영 정보"
          className="mt-10 pt-8 border-t border-stone-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <div>
            <p className="text-xs font-medium text-stone-500 mb-1.5">센터 주소</p>
            <p className="text-sm font-medium text-stone-900 leading-snug">
              {CENTER_INFO.address}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-stone-500 mb-1.5">전화 · 팩스</p>
            <p className="text-sm font-medium text-stone-900 tabular-nums">
              전화{' '}
              <a
                href={`tel:${CENTER_INFO.phone}`}
                className="hover:text-[#14532D] underline decoration-stone-300 underline-offset-4"
              >
                {CENTER_INFO.phone}
              </a>
            </p>
            <p className="text-xs text-stone-600 tabular-nums mt-0.5">
              팩스 {CENTER_INFO.fax}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-stone-500 mb-1.5">운영 시간</p>
            <p className="text-sm font-medium text-stone-900 tabular-nums">
              평일 09:30 – 20:00
            </p>
            <p className="text-xs text-stone-600 mt-0.5">
              학기 중 방과 후 돌봄 · 방학 중 종일 운영
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-stone-500 mb-1.5">관리자 문의</p>
            <p className="text-sm font-medium text-stone-900">
              <a
                href={`mailto:${CENTER_INFO.adminEmail}`}
                className="font-mono text-[13px] hover:text-[#14532D] underline decoration-stone-300 underline-offset-4"
              >
                {CENTER_INFO.adminEmail}
              </a>
            </p>
            <p className="text-xs text-stone-600 mt-0.5">이용 · 봉사 · 후원 및 홈페이지 안내</p>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { CENTER_INFO, GREETING_PARAGRAPHS } from '../data/centerData';

export function GreetingSection() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="greeting" className="py-16 sm:py-20 bg-[#FBF9F5] border-b border-stone-200 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <figure>
              <div className="aspect-4/3 overflow-hidden rounded-lg border border-stone-200 bg-[#EFECE4]">
                {!imageFailed ? (
                  <img
                    src={CENTER_INFO.greetingImage}
                    alt="구로푸른학교 지역아동센터의 따뜻한 상담 및 독서 공간"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-6 text-center bg-[#EFECE4]">
                    <p className="font-serif text-base text-stone-700">
                      {CENTER_INFO.slogan}
                    </p>
                  </div>
                )}
              </div>
              <figcaption className="mt-2.5 text-xs text-stone-500 italic font-serif">
                함께 이야기를 나누고 아이들의 성장을 살피는 구로푸른학교의 오후
              </figcaption>
            </figure>

            <blockquote className="mt-8 py-6 border-y border-stone-300">
              <p className="font-serif text-lg sm:text-xl text-stone-900 leading-relaxed">
                “서로 돕고 함께 나누는 마음은 아이들이 세상을 믿고 한 걸음 더 자라게 하는 가장
                따뜻한 힘입니다.”
              </p>
              <footer className="mt-3 text-xs text-stone-500">
                구로푸른학교 지역아동센터 교육 · 돌봄 지표
              </footer>
            </blockquote>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#14532D] tracking-wide mb-2">
              센터장 인사말
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
              아이 한 명의 하루가 마을의 내일이 됩니다
            </h2>

            <div className="mt-6 pt-6 border-t border-stone-200 space-y-5 max-w-prose">
              {GREETING_PARAGRAPHS.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? 'text-base text-stone-800 leading-[1.85] first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:text-[#14532D] first-letter:float-left first-letter:mr-3 first-letter:mt-0.5'
                      : 'text-base text-stone-700 leading-[1.85]'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4 max-w-prose">
              <div>
                <p className="font-serif text-base font-bold text-stone-900">
                  구로푸른학교 지역아동센터 센터장 및 교직원 일동
                </p>
                <p className="text-xs text-stone-500 mt-1">
                  {CENTER_INFO.address} · 대표전화 {CENTER_INFO.phone}
                </p>
              </div>
              <a
                href={CENTER_INFO.legacySiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-[#14532D] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                기존 센터 안내 페이지 보기
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

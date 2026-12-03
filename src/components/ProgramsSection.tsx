import { useState } from 'react';
import { PROGRAM_CATEGORIES, PROGRAMS, ProgramCategory } from '../data/centerData';

export function ProgramsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProgramCategory>('all');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const visiblePrograms =
    selectedCategory === 'all'
      ? PROGRAMS
      : PROGRAMS.filter((program) => program.category === selectedCategory);

  return (
    <section id="programs" className="py-16 sm:py-20 bg-white border-b border-stone-200 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-stone-200">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#14532D] tracking-wide mb-2">
              센터 프로그램 · 균형 있는 성장 지원
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
              배움과 돌봄이 어우러지는 일상
            </h2>
            <p className="mt-3 text-base text-stone-600 leading-relaxed">
              생활교육, 아동인성교육, 기초학습, 급식·보호, 자립지원 및 지역사회 연계까지 아이들의
              연령과 필요에 맞춘 프로그램을 운영합니다.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="프로그램 분야 필터"
            className="flex flex-wrap items-center gap-1 p-1 bg-stone-100 rounded-lg border border-stone-200 self-start md:self-auto"
          >
            {PROGRAM_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#14532D] ${
                    isActive
                      ? 'bg-white text-stone-900 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visiblePrograms.map((program) => {
            const hasImage = Boolean(program.image) && !brokenImages[program.id];
            return (
              <article
                key={program.id}
                className="rounded-lg bg-[#FBF9F5] border border-stone-200 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {program.image && (
                    <div className="aspect-4/3 bg-[#EFECE4] border-b border-stone-200 overflow-hidden">
                      {hasImage ? (
                        <img
                          src={program.image}
                          alt={program.imageAlt || program.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenImages((prev) => ({ ...prev, [program.id]: true }))
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center p-6 text-center bg-[#EFECE4]">
                          <p className="font-serif text-sm font-medium text-stone-700">
                            {program.title}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-stone-500 mb-3">
                      <span className="font-mono font-medium text-[#14532D] tabular-nums">
                        {program.code}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{program.categoryLabel}</span>
                    </div>

                    <h3 className="text-lg font-semibold text-stone-900 leading-snug">
                      {program.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-stone-600 leading-relaxed">
                      {program.summary}
                    </p>

                    <ul className="mt-4 pt-4 border-t border-stone-200 space-y-1.5 text-sm text-stone-700">
                      {program.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2">
                          <span aria-hidden="true" className="text-[#14532D] font-bold">
                            ·
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 py-3.5 border-t border-stone-200 bg-[#F4F1EA]/70 text-xs text-stone-600 flex items-center justify-between gap-3">
                  <span className="tabular-nums">{program.schedule}</span>
                  <span className="text-stone-500 shrink-0">{program.target}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

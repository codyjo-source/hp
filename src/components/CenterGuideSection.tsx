import {
  ADMISSION_STEPS,
  CENTER_INFO,
  CORE_PILLARS,
  DAILY_SCHEDULE,
} from '../data/centerData';

export function CenterGuideSection() {
  return (
    <section id="about" className="py-16 sm:py-20 bg-white border-b border-stone-200 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#14532D] tracking-wide mb-2">
            센터안내 · 돌봄과 배움의 원칙
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
            아이들의 하루가 안전하고 따뜻하도록
          </h2>
          <p className="mt-3 text-base text-stone-600 leading-relaxed">
            구로푸른학교 지역아동센터는 지역사회 돌봄이 필요한 초·중등 아동·청소년을 위해 보호,
            교육, 문화, 정서지원, 지역사회 연계를 통합적으로 제공합니다.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CORE_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="p-6 rounded-lg bg-[#FBF9F5] border border-stone-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2 pb-3 mb-4 border-b border-stone-200">
                  <span className="font-mono text-sm font-medium text-[#14532D] tabular-nums">
                    {pillar.number}
                  </span>
                  <span className="text-xs text-stone-500">{pillar.subtitle}</span>
                </div>
                <h3 className="text-base font-semibold text-stone-900">{pillar.title}</h3>
                <p className="mt-2.5 text-sm text-stone-600 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-stone-200">
              <h3 className="font-serif text-xl font-bold text-stone-900">
                센터 하루 일과 안내
              </h3>
              <span className="text-xs text-stone-500 tabular-nums">
                월–금 운영 · {CENTER_INFO.hours.closed}
              </span>
            </div>

            <dl className="divide-y divide-stone-200">
              {DAILY_SCHEDULE.map((row) => (
                <div
                  key={row.time}
                  className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                >
                  <dt className="sm:col-span-4 font-mono text-sm font-medium text-[#14532D] tabular-nums">
                    {row.time}
                  </dt>
                  <dd className="sm:col-span-8">
                    <p className="text-sm font-semibold text-stone-900">{row.activity}</p>
                    <p className="mt-1 text-sm text-stone-600 leading-relaxed">{row.detail}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 rounded-lg bg-[#F4F1EA] border border-stone-200">
            <h3 className="font-serif text-xl font-bold text-stone-900">
              센터 이용 및 입소 절차
            </h3>
            <p className="mt-2 text-sm text-stone-600 leading-relaxed">
              방과 후 돌봄과 학습·급식 지원이 필요한 구로구 인근 초·중등 학생 가정은 언제든
              편안하게 상담하실 수 있습니다.
            </p>

            <ol className="mt-6 space-y-5">
              {ADMISSION_STEPS.map((item) => (
                <li key={item.step} className="pt-4 border-t border-stone-300/70 first:pt-0 first:border-t-0">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs font-medium text-[#14532D] tabular-nums">
                      STEP {item.step}
                    </span>
                    <h4 className="text-sm font-semibold text-stone-900">{item.title}</h4>
                  </div>
                  <p className="mt-1.5 text-sm text-stone-600 leading-relaxed">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-6 pt-5 border-t border-stone-300/70 text-xs text-stone-600 space-y-1">
              <p className="tabular-nums">
                이용 문의 전화: <strong className="text-stone-900">{CENTER_INFO.phone}</strong>
              </p>
              <p>
                팩스: <span className="tabular-nums">{CENTER_INFO.fax}</span> · 이메일:{' '}
                <span className="font-mono">{CENTER_INFO.adminEmail}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

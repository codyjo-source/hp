import { CENTER_INFO } from '../data/centerData';

export function Footer() {
  return (
    <footer className="bg-[#F4F1EA] border-t border-stone-200 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-stone-300/80">
          <div className="md:col-span-5">
            <p className="font-serif text-lg font-bold text-stone-900">{CENTER_INFO.fullName}</p>
            <p className="mt-1.5 text-sm text-stone-600">{CENTER_INFO.slogan}</p>
            <p className="mt-4 text-xs text-stone-500 leading-relaxed">
              {CENTER_INFO.address}
            </p>
          </div>

          <div className="md:col-span-4 text-sm text-stone-700 space-y-1.5">
            <p className="text-xs font-medium text-stone-500 mb-2">연락처 및 관리자 안내</p>
            <p className="tabular-nums">
              전화번호:{' '}
              <a
                href={`tel:${CENTER_INFO.phone}`}
                className="font-medium text-stone-900 hover:text-[#14532D]"
              >
                {CENTER_INFO.phone}
              </a>
            </p>
            <p className="tabular-nums">팩스번호: {CENTER_INFO.fax}</p>
            <p>
              관리자 이메일:{' '}
              <a
                href={`mailto:${CENTER_INFO.adminEmail}`}
                className="font-mono text-xs font-medium text-stone-900 hover:text-[#14532D] underline decoration-stone-300 underline-offset-4"
              >
                {CENTER_INFO.adminEmail}
              </a>
            </p>
          </div>

          <div className="md:col-span-3 text-sm text-stone-700">
            <p className="text-xs font-medium text-stone-500 mb-2">바로가기</p>
            <ul className="space-y-1.5 text-sm">
              <li>
                <a href="#about" className="hover:text-[#14532D] transition-colors">
                  센터안내
                </a>
              </li>
              <li>
                <a href="#greeting" className="hover:text-[#14532D] transition-colors">
                  센터장 인사말
                </a>
              </li>
              <li>
                <a href="#programs" className="hover:text-[#14532D] transition-colors">
                  센터 프로그램
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-[#14532D] transition-colors">
                  오시는 길 안내
                </a>
              </li>
              <li>
                <a
                  href={CENTER_INFO.legacySiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-stone-500 hover:text-[#14532D] underline underline-offset-4"
                >
                  기존 홈페이지 (ion.or.kr)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-stone-500">
          <p>
            © {new Date().getFullYear()} {CENTER_INFO.fullName}. All rights reserved.
          </p>
          <p>
            문의 및 관리: <span className="font-mono">{CENTER_INFO.adminEmail}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

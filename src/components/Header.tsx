import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CENTER_INFO } from '../data/centerData';

interface HeaderProps {
  onOpenInquiry: () => void;
}

const NAV_ITEMS = [
  { label: '메인으로', href: '#top' },
  { label: '센터안내', href: '#about' },
  { label: '센터장 인사말', href: '#greeting' },
  { label: '센터 프로그램', href: '#programs' },
  { label: '오시는 길', href: '#location' },
];

export function Header({ onOpenInquiry }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-serif text-lg sm:text-xl font-bold tracking-tight text-stone-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
        >
          {CENTER_INFO.shortName}
        </a>

        <nav
          aria-label="주요 메뉴"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1 border-b border-transparent hover:border-[#14532D] hover:text-stone-900 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenInquiry}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#14532D] hover:bg-[#166534] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
          >
            상담 · 후원 문의
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#14532D]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-stone-200 bg-[#FBF9F5] px-4 py-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-2 text-sm font-medium text-stone-700 hover:text-[#14532D] hover:bg-stone-100/70 rounded-md transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2 border-t border-stone-200">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenInquiry();
              }}
              className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[#14532D] hover:bg-[#166534] rounded-md transition-colors cursor-pointer"
            >
              상담 · 후원 문의
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

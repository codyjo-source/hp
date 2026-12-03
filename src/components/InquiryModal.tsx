import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Mail, Phone, X } from 'lucide-react';
import { CENTER_INFO } from '../data/centerData';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type InquiryType = '이용·입소 상담' | '자원봉사 신청' | '정기·물품 후원' | '기타 문의';

export function InquiryModal({ isOpen, onClose }: InquiryModalProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [inquiryType, setInquiryType] = useState<InquiryType>('이용·입소 상담');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedContact = contact.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('성함 또는 기관명을 입력해 주세요.');
      return;
    }
    if (!trimmedContact || trimmedContact.length < 7) {
      setError('회신받으실 연락처 또는 이메일을 정확히 입력해 주세요.');
      return;
    }
    if (!trimmedMessage) {
      setError('문의 내용을 간략히 작성해 주세요.');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setError(null);
    setName('');
    setContact('');
    setMessage('');
    onClose();
  };

  const mailtoSubject = encodeURIComponent(`[구로푸른학교] ${inquiryType} - ${name || '방문자'}`);
  const mailtoBody = encodeURIComponent(
    `문의 유형: ${inquiryType}\n성함/기관명: ${name}\n연락처: ${contact}\n\n문의 내용:\n${message}`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/55 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose();
      }}
    >
      <div className="w-full max-w-lg rounded-lg bg-[#FBF9F5] border border-stone-200 shadow-xl overflow-hidden">
        <div className="px-6 py-5 bg-white border-b border-stone-200 flex items-center justify-between gap-4">
          <div>
            <h2 id="inquiry-modal-title" className="font-serif text-lg font-bold text-stone-900">
              상담 · 자원봉사 · 후원 문의
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              관리자 이메일{' '}
              <span className="font-mono text-stone-700">{CENTER_INFO.adminEmail}</span> · 전화{' '}
              <span className="tabular-nums text-stone-700">{CENTER_INFO.phone}</span>
            </p>
          </div>
          <button
            type="button"
            aria-label="문의 창 닫기"
            onClick={handleResetAndClose}
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="py-4 space-y-5">
              <div className="flex items-start gap-3 p-4 rounded-md bg-white border border-stone-200">
                <CheckCircle2 className="w-5 h-5 text-[#14532D] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-stone-900">
                    문의 내용이 확인되었습니다
                  </h3>
                  <p className="mt-1 text-sm text-stone-600 leading-relaxed">
                    작성하신 내용으로 메일 발송 창을 열거나, 대표전화(
                    <span className="tabular-nums">{CENTER_INFO.phone}</span>)로 바로 연결하여
                    담당자와 상담하실 수 있습니다.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${CENTER_INFO.adminEmail}?subject=${mailtoSubject}&body=${mailtoBody}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#14532D] hover:bg-[#166534] rounded-md transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>{CENTER_INFO.adminEmail}로 메일 보내기</span>
                </a>
                <a
                  href={`tel:${CENTER_INFO.phone}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-stone-800 bg-white border border-stone-300 hover:bg-stone-50 rounded-md transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#14532D]" />
                  <span>전화 연결 ({CENTER_INFO.phone})</span>
                </a>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="ml-auto px-4 py-2.5 text-sm font-medium text-stone-600 hover:text-stone-900 cursor-pointer"
                >
                  닫기
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1.5">
                  문의 구분
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      '이용·입소 상담',
                      '자원봉사 신청',
                      '정기·물품 후원',
                      '기타 문의',
                    ] as InquiryType[]
                  ).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setInquiryType(type)}
                      className={`py-2 px-3 text-xs font-medium rounded-md border text-left transition-colors cursor-pointer ${
                        inquiryType === type
                          ? 'bg-[#14532D] text-white border-[#14532D]'
                          : 'bg-white text-stone-700 border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="inquiry-name" className="block text-xs font-medium text-stone-700 mb-1.5">
                    성함 / 기관명
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="예: 김OO"
                    className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-md focus:outline-2 focus:outline-[#14532D]"
                  />
                </div>
                <div>
                  <label htmlFor="inquiry-contact" className="block text-xs font-medium text-stone-700 mb-1.5">
                    연락처 또는 이메일
                  </label>
                  <input
                    id="inquiry-contact"
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="010-0000-0000"
                    className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-md focus:outline-2 focus:outline-[#14532D]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="inquiry-message" className="block text-xs font-medium text-stone-700 mb-1.5">
                  문의 내용
                </label>
                <textarea
                  id="inquiry-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="아동 학년, 이용 희망 시기, 자원봉사 또는 후원 관련 내용을 남겨주세요."
                  className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-md focus:outline-2 focus:outline-[#14532D]"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-red-700">
                  {error}
                </p>
              )}

              <div className="pt-2 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${CENTER_INFO.adminEmail}`}
                  className="text-xs text-stone-500 hover:text-stone-800 underline underline-offset-4"
                >
                  직접 메일 쓰기 ({CENTER_INFO.adminEmail})
                </a>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100 rounded-md transition-colors cursor-pointer"
                  >
                    취소
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-sm font-medium text-white bg-[#14532D] hover:bg-[#166534] rounded-md transition-colors cursor-pointer"
                  >
                    문의 내용 정리하기
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

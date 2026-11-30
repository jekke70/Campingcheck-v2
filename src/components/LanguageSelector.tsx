import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { LANGUAGES } from '../i18n/translations';
import type { LanguageCode } from '../types';

interface LanguageSelectorProps {
  lang: LanguageCode;
  onChange: (lang: LanguageCode) => void;
  align?: 'left' | 'right';
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  lang,
  onChange,
  align = 'right',
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const active = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Language: ${active.nativeName}`}
        className="inline-flex items-center gap-1.5 min-h-[40px] px-2.5 py-1.5 rounded-xl border border-[#D4A373]/30 bg-[#1A312A] text-[#F8F5F0] hover:border-[#E09F3E]/60 transition-colors text-xs font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E09F3E] cursor-pointer"
      >
        <span className="text-base leading-none" aria-hidden="true">
          {active.flag}
        </span>
        <span className="tracking-wide">{active.short}</span>
        <ChevronDown className="w-3.5 h-3.5 text-[#8FA39B]" />
      </button>

      {open && (
        <div
          role="listbox"
          className={`absolute top-full mt-2 z-50 w-44 rounded-2xl border border-[#D4A373]/25 bg-[#1A312A] shadow-2xl py-1.5 ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          {LANGUAGES.map((item) => {
            const isSelected = item.code === lang;
            return (
              <button
                key={item.code}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(item.code);
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 text-sm transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#E09F3E]/15 text-[#E09F3E] font-semibold'
                    : 'text-[#F8F5F0] hover:bg-[#0F1E19]/60'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span className="text-base leading-none" aria-hidden="true">
                    {item.flag}
                  </span>
                  <span>{item.nativeName}</span>
                </span>
                <span className="text-xs font-mono-num text-[#8FA39B]">
                  {item.short}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

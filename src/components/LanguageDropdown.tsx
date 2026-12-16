import React, { useState, useRef, useEffect } from 'react';
import { useWork } from '../context/WorkContext';
import { Language } from '../utils/i18n';
import { ChevronDown, Check } from 'lucide-react';

const LANG_OPTIONS: Array<{ code: Language; short: string; label: string; flag: string }> = [
  { code: 'ro', short: 'RO', label: 'Română', flag: '🇷🇴' },
  { code: 'en', short: 'EN', label: 'English', flag: '🇬🇧' },
  { code: 'fil', short: 'FIL', label: 'Filipino', flag: '🇵🇭' },
];

export const LanguageDropdown: React.FC = () => {
  const { language, setLanguage, t } = useWork();
  const [open, setOpen] = useState<boolean>(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [open]);

  const currentOption = LANG_OPTIONS.find((o) => o.code === language) || LANG_OPTIONS[0];

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={t.languageTitle}
        aria-expanded={open}
        className="glass-pill h-10 px-3 flex items-center gap-1.5 text-xs font-extrabold text-white hover:scale-105 active:scale-95 transition-all"
      >
        <span>{currentOption.flag}</span>
        <span>{currentOption.short}</span>
        <ChevronDown
          size={13}
          className={`text-slate-400 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-36 glass-card p-1.5 z-50 flex flex-col gap-1 border border-white/15 shadow-2xl animate-fadeIn">
          {LANG_OPTIONS.map((opt) => {
            const isActive = language === opt.code;
            return (
              <button
                key={opt.code}
                type="button"
                onClick={() => {
                  setLanguage(opt.code);
                  setOpen(false);
                }}
                className={`w-full px-2.5 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${
                  isActive
                    ? 'bg-[#2686F3] !text-white shadow-[0_2px_8px_rgba(38,134,243,0.45)]'
                    : 'text-slate-200 hover:bg-white/10'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span>{opt.flag}</span>
                  <span>{opt.label}</span>
                </span>
                {isActive && <Check size={14} />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

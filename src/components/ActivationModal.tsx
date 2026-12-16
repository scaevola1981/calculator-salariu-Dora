import React, { useState } from 'react';
import { useWork } from '../context/WorkContext';
import { Language } from '../utils/i18n';
import { getLogoSrc } from '../utils/appIcon';
import { activateWithCode } from '../utils/activation';
import { KeyRound, ShieldCheck, AlertCircle, Loader2, ArrowRight } from 'lucide-react';

const LANG_OPTIONS: Array<{ code: Language; label: string }> = [
  { code: 'ro', label: '🇷🇴 RO' },
  { code: 'en', label: '🇬🇧 EN' },
  { code: 'fil', label: '🇵🇭 FIL' },
];

interface ActivationModalProps {
  onActivated: () => void;
}

export const ActivationModal: React.FC<ActivationModalProps> = ({ onActivated }) => {
  const { language, setLanguage, t } = useWork();
  const [code, setCode] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    setErrorMsg(null);
    setLoading(true);

    const res = await activateWithCode(code);
    setLoading(false);

    if (res.ok) {
      onActivated();
      return;
    }

    switch (res.reason) {
      case 'used_on_another_device':
        setErrorMsg(t.activationUsedOther);
        break;
      case 'revoked':
        setErrorMsg(t.activationRevoked);
        break;
      case 'network':
      case 'unconfigured':
        setErrorMsg(t.activationNetworkErr);
        break;
      default:
        setErrorMsg(t.activationInvalid);
        break;
    }
  };

  return (
    <div
      className="fixed inset-0 z-[6000] flex flex-col items-center justify-center px-5"
      style={{
        backgroundColor: 'inherit',
        paddingTop: 'max(24px, env(safe-area-inset-top, 0px))',
        paddingBottom: 'max(24px, env(safe-area-inset-bottom, 0px))',
      }}
    >
      <div className="w-full max-w-sm flex flex-col items-center relative z-10 animate-pop-spring">
        {/* Language Switcher Pills */}
        <div className="neu-inset-well p-1 rounded-full flex items-center gap-1 mb-5">
          {LANG_OPTIONS.map((opt) => (
            <button
              key={opt.code}
              type="button"
              onClick={() => setLanguage(opt.code)}
              className={`px-3 py-1 rounded-full text-xs font-extrabold transition-all ${
                language === opt.code
                  ? 'bg-[#2686F3] !text-white shadow-[0_2px_10px_rgba(38,134,243,0.45)]'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Floating Squircle Logo */}
        <div className="mb-5 w-24 h-24 rounded-3xl neu-icon-box p-2.5 flex items-center justify-center animate-float-logo">
          <img
            src={getLogoSrc(language)}
            alt="Logo Contor Ore"
            className="w-full h-full object-contain"
          />
        </div>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 glass-pill px-3.5 py-1.5 mb-2.5 text-[11px] font-bold text-[#2686F3]">
            <ShieldCheck size={14} />
            <span>{t.activationBadge}</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">
            {t.activationTitle}
          </h1>
          <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
            {t.activationSubtitle}
          </p>
        </div>

        {/* Activation Form Card */}
        <form onSubmit={handleSubmit} className="glass-card w-full p-5 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <KeyRound size={14} className="text-[#2686F3]" />
              {t.activationCodeLabel}
            </label>
            <input
              type="text"
              value={code}
              onChange={(e) => {
                setCode(e.target.value.toUpperCase());
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder={t.activationCodePlaceholder}
              className="neo-input-inset !rounded-full w-full text-center text-base font-extrabold tracking-widest uppercase py-3 px-4"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              required
            />
          </div>

          {errorMsg && (
            <div className="neu-inset-well rounded-2xl p-3 flex items-center gap-2 text-xs font-bold text-rose-400">
              <AlertCircle size={16} className="flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || code.trim().length < 4}
            className="neo-button !rounded-full w-full py-3.5 mt-1 text-sm font-extrabold text-white flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                <span>{t.activatingBtn}</span>
              </>
            ) : (
              <>
                <span>{t.activateBtn}</span>
                <ArrowRight size={18} />
              </>
            )}
          </button>

          <p className="text-[11px] text-slate-400 text-center">
            {t.activationOfflineNote}
          </p>
        </form>
      </div>
    </div>
  );
};

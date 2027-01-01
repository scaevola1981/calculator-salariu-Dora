import React, { useState, useEffect } from 'react';
import { Capacitor, PluginListenerHandle } from '@capacitor/core';
import { APP_VERSION, AppUpdater, UpdateInfo } from '../utils/updater';
import { useWork } from '../context/WorkContext';
import { Download, X, CheckCircle2, AlertCircle, ShieldCheck, ArrowRight } from 'lucide-react';

interface UpdateModalProps {
  updateInfo: UpdateInfo;
  onClose: () => void;
}

type UpdateStage = 'ready' | 'downloading' | 'needs_permission' | 'installing' | 'error';

export const UpdateModal: React.FC<UpdateModalProps> = ({ updateInfo, onClose }) => {
  const { t } = useWork();
  const [stage, setStage] = useState<UpdateStage>('ready');
  const [progress, setProgress] = useState<number>(0);
  const [errorMsg, setErrorMsg] = useState<string>('');

  useEffect(() => {
    let listener: PluginListenerHandle | null = null;

    if (Capacitor.isNativePlatform()) {
      AppUpdater.addListener('downloadProgress', (data) => {
        setProgress(data.progress);
      }).then((handle) => {
        listener = handle;
      });
    }

    return () => {
      if (listener) {
        listener.remove();
      }
    };
  }, []);

  const handleStartUpdate = async () => {
    if (!updateInfo.downloadUrl) return;

    if (!Capacitor.isNativePlatform()) {
      if (updateInfo.downloadUrl === 'web-reload') {
        try {
          const url = new URL(window.location.href);
          url.searchParams.set('v', updateInfo.latestVersion);
          window.location.replace(url.toString());
        } catch {
          window.location.reload();
        }
        return;
      }
      window.open(updateInfo.downloadUrl, '_blank');
      onClose();
      return;
    }

    try {
      setStage('downloading');
      setProgress(0);
      setErrorMsg('');

      if (updateInfo.otaUrl) {
        await AppUpdater.applyOtaUpdate({
          url: updateInfo.otaUrl,
          version: updateInfo.latestVersion,
        });
        setStage('installing');
        return;
      }

      const result = await AppUpdater.downloadAndInstall({ url: updateInfo.downloadUrl });
      if (result.needsPermission) {
        setStage('needs_permission');
      } else {
        setStage('installing');
      }
    } catch (err: any) {
      setStage('error');
      setErrorMsg(err?.message || t.downloadErrorDefault);
    }
  };

  const handleInstallCached = async () => {
    try {
      setErrorMsg('');
      const result = await AppUpdater.installCachedApk();
      if (result.needsPermission) {
        setStage('needs_permission');
      } else {
        setStage('installing');
      }
    } catch (err: any) {
      setStage('error');
      setErrorMsg(err?.message || t.installErrorDefault);
    }
  };

  return (
    <div className="modal-backdrop" onClick={stage === 'downloading' ? undefined : onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#2686F3]/20 border border-[#2686F3]/40 flex items-center justify-center text-[#2686F3]">
              <Download size={18} />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                {t.updateModalSubtitle}
              </span>
              <h3 className="text-base font-extrabold text-white">
                {t.updateModalTitle}
              </h3>
            </div>
          </div>

          {stage !== 'downloading' && (
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-slate-300 hover:text-white"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Version Comparison Card */}
        <div className="mt-4 glass-card p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">
              {t.installedNow}
            </span>
            <span className="text-base font-extrabold font-mono-num text-slate-300">
              v{APP_VERSION}
            </span>
          </div>

          <ArrowRight size={20} className="text-[#2686F3]" />

          <div className="text-right">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">
              {t.newVersion}
            </span>
            <span className="text-base font-extrabold font-mono-num text-[#2686F3]">
              v{updateInfo.latestVersion}
            </span>
          </div>
        </div>

        {/* Stage Content */}
        <div className="mt-4">
          {stage === 'ready' && (
            <div className="flex flex-col gap-3">
              <p className="text-xs text-slate-300 leading-relaxed">
                {t.updateReadyDesc}
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="glass-pill py-3 text-xs font-bold text-slate-300 hover:text-white active:scale-95 transition-all border border-white/15"
                >
                  {t.laterBtn}
                </button>
                <button
                  type="button"
                  onClick={handleStartUpdate}
                  className="neo-button py-3 text-xs font-extrabold text-white flex items-center justify-center gap-1.5"
                >
                  <Download size={16} />
                  <span>{t.updateNowBtn}</span>
                </button>
              </div>
            </div>
          )}

          {stage === 'downloading' && (
            <div className="flex flex-col gap-2.5 py-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-white">{t.downloadingUpdate}</span>
                <span className="font-mono-num text-[#79BEEE]">{progress}%</span>
              </div>
              <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden border border-white/10">
                <div
                  className="h-full bg-gradient-to-r from-[#2686F3] to-[#79BEEE] transition-all duration-150 rounded-full"
                  style={{ width: `${Math.max(4, progress)}%` }}
                />
              </div>
              <span className="text-[11px] text-slate-400 text-center">
                {t.doNotCloseApp}
              </span>
            </div>
          )}

          {stage === 'needs_permission' && (
            <div className="flex flex-col gap-3">
              <div className="glass-card p-3 border border-amber-500/40 flex items-start gap-2.5">
                <ShieldCheck size={20} className="text-amber-400 flex-shrink-0 mt-0.5" />
                <div className="text-xs text-slate-200 leading-relaxed">
                  {t.permissionPromptPrefix} <strong>{t.permissionPromptBold}</strong> {t.permissionPromptSuffix}
                </div>
              </div>
              <button
                type="button"
                onClick={handleInstallCached}
                className="neo-button w-full py-3.5 text-sm font-extrabold text-white flex items-center justify-center gap-2"
              >
                <CheckCircle2 size={18} />
                <span>{t.continueInstallBtn}</span>
              </button>
            </div>
          )}

          {stage === 'installing' && (
            <div className="flex flex-col items-center gap-2 py-3 text-center">
              <CheckCircle2 size={32} className="text-emerald-400" />
              <div className="text-sm font-bold text-white">
                {t.installerStartedTitle}
              </div>
              <p className="text-xs text-slate-400">
                {t.installerStartedDesc}
              </p>
            </div>
          )}

          {stage === 'error' && (
            <div className="flex flex-col gap-3">
              <div className="glass-card p-3 border border-rose-500/40 flex items-start gap-2.5">
                <AlertCircle size={18} className="text-rose-400 flex-shrink-0 mt-0.5" />
                <div className="text-xs text-rose-300">{errorMsg}</div>
              </div>
              <button
                type="button"
                onClick={handleStartUpdate}
                className="neo-button w-full py-3 text-sm font-extrabold text-white"
              >
                {t.retryBtn}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

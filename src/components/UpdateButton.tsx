import React from 'react';
import { useWork } from '../context/WorkContext';
import { APP_VERSION } from '../utils/updater';
import { Download, RefreshCw } from 'lucide-react';

export const UpdateButton: React.FC = () => {
  const { updateInfo, checkingUpdate, recheckUpdate, openUpdatePrompt } = useWork();

  const handleClick = async () => {
    if (updateInfo?.hasUpdate && updateInfo.downloadUrl) {
      openUpdatePrompt();
      return;
    }
    const info = await recheckUpdate(true);
    if (info?.hasUpdate && info.downloadUrl) {
      openUpdatePrompt();
    }
  };

  const hasUpdate = Boolean(updateInfo?.hasUpdate);

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={checkingUpdate}
      aria-label={
        hasUpdate
          ? `Update nou v${updateInfo?.latestVersion} disponibil`
          : `Verifică update (v${APP_VERSION})`
      }
      title={
        hasUpdate
          ? `Update nou v${updateInfo?.latestVersion}! Apasă pentru actualizare`
          : `Verifică update (v${APP_VERSION})`
      }
      className={`relative w-[42px] h-10 rounded-full flex items-center justify-center transition-all active:scale-95 !text-white flex-shrink-0 ${
        hasUpdate
          ? 'bg-red-600 update-btn-pulse'
          : 'bg-[#2686F3] shadow-[0_0_12px_rgba(38,134,243,0.45)] hover:scale-105'
      }`}
    >
      {hasUpdate ? (
        <>
          <Download size={16} />
          <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-red-500 animate-ping" />
          <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-red-600 ring-2 ring-white" />
        </>
      ) : (
        <RefreshCw size={16} className={checkingUpdate ? 'animate-spin' : ''} />
      )}
    </button>
  );
};

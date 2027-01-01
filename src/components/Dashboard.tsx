import React, { useState } from 'react';
import { useWork } from '../context/WorkContext';
import {
  formatMinutesToHM,
  formatMinutesToDecimal,
  formatMoney,
  formatElapsedMs,
} from '../utils/timeFormat';
import {
  Clock,
  Coins,
  CalendarCheck,
  Sun,
  Moon,
} from 'lucide-react';
import { getLogoSrc } from '../utils/appIcon';
import { LanguageDropdown } from './LanguageDropdown';
import { UpdateButton } from './UpdateButton';

export const Dashboard: React.FC = () => {
  const {
    hourlyRate,
    activeShift,
    elapsedMs,
    selectedMonth,
    setSelectedMonth,
    selectedMonthDate,
    totalMinutesMonth,
    totalMoneyMonth,
    daysWorkedMonth,
    dailyBarsData,
    theme,
    toggleTheme,
    language,
    t,
  } = useWork();

  const [selectedBarIndex, setSelectedBarIndex] = useState<number | null>(null);

  const isRunning = activeShift?.isRunning;
  const liveTimer = formatElapsedMs(elapsedMs);
  const liveShiftHours = elapsedMs / (1000 * 3600);
  const liveShiftEarnings = liveShiftHours * hourlyRate;

  const currentYear = selectedMonthDate.getFullYear();
  const currentMonthIdx = selectedMonthDate.getMonth();
  const monthName = `${t.monthNames[currentMonthIdx]} ${currentYear}`;

  // Highest daily hours for chart scaling
  const maxDailyMinutes = Math.max(480, ...dailyBarsData.map((b) => b.minutes)); // at least 8h scale
  const dailyAverageHours =
    daysWorkedMonth > 0 ? (totalMinutesMonth / 60 / daysWorkedMonth).toFixed(1) : '0';

  const selectedBar = selectedBarIndex !== null ? dailyBarsData[selectedBarIndex] : null;

  return (
    <div className="flex flex-col gap-4 pb-28">
      {/* Top Header & Controls */}
      <div className="flex items-center justify-between pt-1">
        <div className="w-10 h-10 rounded-2xl neu-icon-box p-1 flex items-center justify-center flex-shrink-0">
          <img
            src={getLogoSrc(language)}
            alt="Logo Contor Ore Dora"
            className="w-8 h-8 object-contain"
          />
        </div>

        {/* Header Right Controls: Language + Update + Theme Toggle */}
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <LanguageDropdown />
          <UpdateButton />

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Schimbă la tema albă' : 'Schimbă la tema întunecată'}
            title={theme === 'dark' ? 'Temă Albă' : 'Temă Întunecată'}
            className="glass-pill w-10 h-10 flex items-center justify-center text-amber-300 hover:scale-105 active:scale-95 transition-all"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} className="text-sky-600" />}
          </button>
        </div>
      </div>

      {/* Live Shift Glowing Card (if currently running) */}
      {isRunning && (
        <div className="glass-card p-4 border border-rose-500/30 bg-gradient-to-br from-rose-950/40 via-slate-900/60 to-slate-950/80 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-rose-300">
                {t.activeShiftTitle}
              </span>
            </div>
            <span className="text-[11px] font-mono-num text-slate-400">
              {t.startedAt} {activeShift?.startFormatted}
            </span>
          </div>

          <div className="flex items-baseline justify-between mt-1">
            <div className="font-mono-num text-3xl font-extrabold tracking-tight text-white drop-shadow-md">
              {liveTimer.hours}:{liveTimer.minutes}:{liveTimer.seconds}
            </div>
            <div className="text-right">
              <span className="text-[10px] uppercase font-semibold text-slate-400 block">
                {t.earnedInShift}
              </span>
              <span className="font-mono-num text-sm font-bold text-emerald-400">
                +{formatMoney(liveShiftEarnings)}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Top Two Side-by-Side Cards (50% / 50%) */}
      <div className="grid grid-cols-2 gap-4 items-stretch">
        {/* Left Card: Ore Lucrate */}
        <div className="glass-card p-4 flex flex-col justify-between gap-3 relative overflow-hidden">
          <div className="flex items-center justify-between gap-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {t.hoursWorked}
            </span>
            <div className="w-8 h-8 rounded-xl neu-icon-box flex items-center justify-center text-sky-400 flex-shrink-0">
              <Clock size={16} />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <div className="text-2xl font-extrabold tracking-tight text-white font-mono-num leading-tight">
              {formatMinutesToHM(totalMinutesMonth)}
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-semibold text-sky-400 font-mono-num">
                {formatMinutesToDecimal(totalMinutesMonth)}
              </span>
              <span className="text-[10px] text-slate-400">{t.decimalTotal}</span>
            </div>
          </div>
        </div>

        {/* Right Card: Bani Acumulați */}
        <div className="glass-card p-4 flex flex-col justify-between gap-3 relative overflow-hidden">
          <div className="flex items-center justify-between gap-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {t.moneyEarned}
            </span>
            <div className="w-8 h-8 rounded-xl neu-icon-box flex items-center justify-center text-emerald-400 flex-shrink-0">
              <Coins size={16} />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <div className="text-2xl font-extrabold tracking-tight text-emerald-400 font-mono-num leading-tight truncate">
              {formatMoney(totalMoneyMonth)}
            </div>
            <div className="flex items-center gap-1">
              <span className="text-[10px] text-slate-400">{t.rateLabel}</span>
              <span className="text-[11px] font-bold text-slate-200 font-mono-num">
                {hourlyRate} €/h
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Chart Section: Bar Chart with Days */}
      <div className="glass-card p-4 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          {/* Recessed Segmented Track in top-left of Chart Card */}
          <div className="neu-inset-well p-1 rounded-full flex items-center gap-1">
            <button
              type="button"
              onClick={() => {
                setSelectedMonth('previous');
                setSelectedBarIndex(null);
              }}
              className={`px-3 py-1 text-[11px] font-bold rounded-full transition-all ${
                selectedMonth === 'previous'
                  ? 'bg-[#2686F3] !text-white shadow-[0_3px_10px_rgba(38,134,243,0.45)]'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {t.prevMonth}
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedMonth('current');
                setSelectedBarIndex(null);
              }}
              className={`px-3 py-1 text-[11px] font-bold rounded-full transition-all ${
                selectedMonth === 'current'
                  ? 'bg-[#2686F3] !text-white shadow-[0_3px_10px_rgba(38,134,243,0.45)]'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {t.currMonth}
            </button>
          </div>

          <div className="text-right flex-shrink-0">
            <span className="text-xs font-bold text-sky-300 font-mono-num">
              {dailyAverageHours}h {t.perDay}
            </span>
          </div>
        </div>

        {/* Selected Bar Details Pill */}
        {selectedBar && (
          <div className="glass-pill px-3 py-2 flex items-center justify-between text-xs animate-fadeIn">
            <div className="flex items-center gap-2">
              <span className="font-bold text-white">
                {t.dayPrefix} {selectedBar.day} ({selectedBar.dayOfWeek})
              </span>
              {selectedBar.isToday && (
                <span className="text-[9px] font-extrabold bg-sky-500 text-slate-950 px-1.5 py-0.5 rounded-full uppercase">
                  {t.today}
                </span>
              )}
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono-num font-bold text-sky-300">
                {formatMinutesToHM(selectedBar.minutes)}
              </span>
              <span className="font-mono-num font-bold text-emerald-400">
                {formatMoney((selectedBar.minutes / 60) * hourlyRate)}
              </span>
            </div>
          </div>
        )}

        {/* Bar Chart Container */}
        <div className="mt-2 pt-4 pb-1 w-full">
          <div className="flex items-end gap-[2px] h-36 w-full">
            {dailyBarsData.map((bar, index) => {
              const heightPercent =
                bar.minutes > 0
                  ? Math.max(12, Math.round((bar.minutes / maxDailyMinutes) * 100))
                  : 4;
              const isSelected = selectedBarIndex === index;
              const hasWork = bar.minutes > 0;
              const showLabel =
                bar.day === 1 ||
                bar.day % 5 === 0 ||
                bar.day === dailyBarsData.length ||
                bar.isToday ||
                isSelected;

              return (
                <div
                  key={bar.dateKey}
                  onClick={() => setSelectedBarIndex(isSelected ? null : index)}
                  className="flex-1 flex flex-col items-center h-full justify-end cursor-pointer group min-w-0"
                >
                  {/* The bar element */}
                  <div
                    style={{
                      height: `${heightPercent}%`,
                      minHeight: hasWork ? '8px' : bar.isToday ? '12px' : '6px',
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    }}
                    className={`w-full rounded-md transition-all ${
                      isSelected
                        ? 'bg-gradient-to-t from-[#2686F3] to-[#79BEEE] shadow-[0_0_12px_rgba(38,134,243,0.75)]'
                        : hasWork
                        ? 'bg-gradient-to-t from-[#2686F3] to-[#84AFE6] shadow-[0_2px_8px_rgba(38,134,243,0.35)]'
                        : bar.isToday
                        ? 'neu-icon-box border border-sky-400/60'
                        : 'neu-inset-well'
                    }`}
                  />

                  {/* Day number */}
                  <span
                    className={`text-[8px] font-mono-num mt-1.5 block h-3 leading-none ${
                      isSelected
                        ? 'font-bold text-sky-300 scale-110'
                        : bar.isToday
                        ? 'font-bold text-white'
                        : showLabel
                        ? 'text-slate-400 font-medium'
                        : 'text-transparent'
                    }`}
                  >
                    {bar.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full neu-inset-well inline-flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2686F3]" />
              </span>
              <span>{t.workedDay}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full neu-inset-well inline-block" />
              <span>{t.dayOff}</span>
            </div>
          </div>
          <span className="font-mono-num">{t.maxPerDay} {(maxDailyMinutes / 60).toFixed(0)}h {t.perDay}</span>
        </div>
      </div>

      {/* Daily Breakdown (Stitch Etched Inner Summary Style) */}
      <div className="glass-card p-4 flex flex-col gap-3 text-xs text-slate-300">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-xl neu-icon-box text-sky-400 flex items-center justify-center">
              <CalendarCheck size={15} />
            </div>
            <h2 className="text-sm font-bold text-white">
              {t.breakdownTitle} {monthName}
            </h2>
          </div>
          <span className="text-[11px] font-mono-num text-slate-400 flex-shrink-0">
            {daysWorkedMonth} {daysWorkedMonth === 1 ? t.daySingular : t.dayPlural}
          </span>
        </div>

        {/* Etched Inner Container */}
        <div className="neu-etched rounded-2xl p-3.5 flex flex-col gap-2.5">
          {/* Worked Days List */}
          {dailyBarsData.some((b) => b.minutes > 0 || b.isLeave) ? (
            <div className="flex flex-col gap-1.5">
              {dailyBarsData
                .filter((b) => b.minutes > 0 || b.isLeave)
                .map((bar) => {
                  const dayMoney = Math.round(((bar.minutes / 60) * hourlyRate) * 100) / 100;
                  return (
                    <div
                      key={bar.dateKey}
                      className="flex items-center justify-between py-1.5 px-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05]"
                    >
                      <div className="flex items-center gap-1.5 min-w-[115px]">
                        <span className="font-mono-num font-bold text-[#2686F3]">
                          {String(bar.day).padStart(2, '0')} {t.monthNamesShort[currentMonthIdx]}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          {bar.dayOfWeek}
                        </span>
                        {bar.isLeave && (
                          <span className="text-[9px] font-extrabold bg-amber-500/20 text-amber-400 border border-amber-500/30 px-1.5 py-0.5 rounded-md">
                            CO
                          </span>
                        )}
                      </div>

                      <span className="font-mono-num font-semibold text-sky-300">
                        {bar.isLeave && bar.minutes === 0 ? t.leaveLabel : formatMinutesToHM(bar.minutes)}
                      </span>

                      <span className="font-mono-num font-bold text-emerald-400 min-w-[68px] text-right">
                        {formatMoney(dayMoney)}
                      </span>
                    </div>
                  );
                })}
            </div>
          ) : (
            <div className="text-center py-2 text-slate-400 text-[11px]">
              {t.noDaysWorked}
            </div>
          )}

          {/* Total Row at the end of calculation */}
          <div className="pt-2.5 flex items-center justify-between px-0.5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-white">
              {t.total}
            </span>
            <span className="font-mono-num text-sm font-extrabold text-sky-300">
              {formatMinutesToHM(totalMinutesMonth)}
            </span>
            <span className="font-mono-num text-base font-extrabold text-emerald-400 min-w-[68px] text-right">
              {formatMoney(totalMoneyMonth)}
            </span>
          </div>
        </div>
      </div>

      {/* Worked Days Extruded Pill */}
      <div className="flex justify-center">
        <span className="glass-pill text-[11px] font-mono-num font-bold text-slate-300 px-4 py-1.5">
          {daysWorkedMonth} {daysWorkedMonth === 1 ? t.workedDaySingular : t.workedDayPlural}
        </span>
      </div>
    </div>
  );
};


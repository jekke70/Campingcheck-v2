import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Caravan,
  Check,
  ChevronDown,
  ChevronUp,
  PartyPopper,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  Snowflake,
  Sun,
  Trash2,
  Truck,
} from 'lucide-react';
import { CHECKLIST_ITEMS } from '../data/checklistItems';
import type { TranslationBundle } from '../i18n/translations';
import type {
  CampType,
  ChecklistCategoryId,
  CustomChecklistItem,
  LanguageCode,
  PhaseType,
  SeasonalMode,
  SeasonType,
  VehicleType,
} from '../types';

const SUMMER_BANNER_IMG = '/src/assets/images/summer_camping_banner_1795534739036.jpg';
const WINTER_BANNER_IMG = '/src/assets/images/winter_camping_banner_1795534721328.jpg';

const CATEGORY_ORDER: ChecklistCategoryId[] = [
  'pitchSetup',
  'seasonalSetup',
  'utilities',
  'heatingWinter',
  'interiorGear',
  'hitchSafety',
  'custom',
];

interface ChecklistTabProps {
  t: TranslationBundle;
  lang: LanguageCode;
  vehicle: VehicleType;
  campType: CampType;
  season: SeasonType;
  seasonalMode: SeasonalMode;
  phase: PhaseType;
  checkedIds: string[];
  customItems: CustomChecklistItem[];
  onChangeVehicle: (v: VehicleType) => void;
  onChangeCampType: (c: CampType) => void;
  onChangeSeason: (s: SeasonType) => void;
  onChangeSeasonalMode: (m: SeasonalMode) => void;
  onChangePhase: (p: PhaseType) => void;
  onToggleCheck: (id: string) => void;
  onAddCustomItem: (text: string, important: boolean) => void;
  onDeleteCustomItem: (id: string) => void;
  onResetCurrentView: (visibleIds: string[]) => void;
  onResetAllChecks: () => void;
}

export const ChecklistTab: React.FC<ChecklistTabProps> = ({
  t,
  lang,
  vehicle,
  campType,
  season,
  seasonalMode,
  phase,
  checkedIds,
  customItems,
  onChangeVehicle,
  onChangeCampType,
  onChangeSeason,
  onChangeSeasonalMode,
  onChangePhase,
  onToggleCheck,
  onAddCustomItem,
  onDeleteCustomItem,
  onResetCurrentView,
  onResetAllChecks,
}) => {
  const [filtersOpen, setFiltersOpen] = useState(true);
  const [customText, setCustomText] = useState('');
  const [customImportant, setCustomImportant] = useState(false);
  const [confirmModal, setConfirmModal] = useState<'view' | 'all' | null>(null);
  const [bannerImgFailed, setBannerImgFailed] = useState(false);

  const checkedSet = useMemo(() => new Set(checkedIds), [checkedIds]);

  // Built-in items matching current filter selection
  const visibleBuiltIn = useMemo(() => {
    return CHECKLIST_ITEMS.filter((item) => {
      if (!item.vehicles.includes(vehicle)) return false;
      if (!item.campTypes.includes(campType)) return false;
      if (!item.seasons.includes(season)) return false;
      if (!item.phases.includes(phase)) return false;
      if (campType === 'seasonal') {
        if (item.seasonalModes && !item.seasonalModes.includes(seasonalMode)) {
          return false;
        }
      }
      return true;
    });
  }, [vehicle, campType, season, seasonalMode, phase]);

  // Custom items matching current combination
  const visibleCustom = useMemo(() => {
    return customItems.filter((item) => {
      if (item.vehicle !== vehicle) return false;
      if (item.campType !== campType) return false;
      if (item.season !== season) return false;
      if (item.phase !== phase) return false;
      if (campType === 'seasonal' && item.seasonalMode !== seasonalMode) return false;
      return true;
    });
  }, [customItems, vehicle, campType, season, seasonalMode, phase]);

  const allVisibleIds = useMemo(
    () => [...visibleBuiltIn.map((i) => i.id), ...visibleCustom.map((c) => c.id)],
    [visibleBuiltIn, visibleCustom]
  );

  const totalCount = allVisibleIds.length;
  const doneCount = useMemo(
    () => allVisibleIds.filter((id) => checkedSet.has(id)).length,
    [allVisibleIds, checkedSet]
  );
  const progressPct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
  const isAllDone = totalCount > 0 && doneCount === totalCount;

  const phaseLabels = useMemo(() => {
    if (campType === 'seasonal') {
      if (seasonalMode === 'visit') {
        return {
          arrival: t.filters.phaseVisitArrival,
          departure: t.filters.phaseVisitDeparture,
        };
      }
      return {
        arrival: t.filters.phaseSeasonStart,
        departure: t.filters.phaseSeasonEnd,
      };
    }
    return {
      arrival: t.filters.arrival,
      departure: t.filters.departure,
    };
  }, [campType, seasonalMode, t.filters]);

  const activeSummaryParts = [
    vehicle === 'caravan' ? t.filters.caravan : t.filters.motorhome,
    campType === 'overnight'
      ? t.filters.overnight
      : campType === 'extended'
        ? t.filters.extended
        : t.filters.seasonal,
    season === 'summer' ? t.filters.summer : t.filters.winter,
    phase === 'arrival' ? phaseLabels.arrival : phaseLabels.departure,
  ];

  const groupedBuiltIn = useMemo(() => {
    const map: Partial<Record<ChecklistCategoryId, typeof visibleBuiltIn>> = {};
    for (const item of visibleBuiltIn) {
      if (!map[item.category]) map[item.category] = [];
      map[item.category]!.push(item);
    }
    return map;
  }, [visibleBuiltIn]);

  const handleSubmitCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = customText.trim();
    if (!cleaned) return;
    onAddCustomItem(cleaned, customImportant);
    setCustomText('');
    setCustomImportant(false);
  };

  const bannerSrc = season === 'winter' ? WINTER_BANNER_IMG : SUMMER_BANNER_IMG;

  return (
    <div className="space-y-6">
      {/* Dynamic Summer / Winter Atmospheric Banner */}
      <section className="relative rounded-2xl overflow-hidden border border-[#D4A373]/25 min-h-[156px] sm:min-h-[184px] flex flex-col justify-end">
        {!bannerImgFailed ? (
          <img
            key={bannerSrc}
            src={bannerSrc}
            alt={season === 'winter' ? 'Winter mountain campsite' : 'Summer lakeside campsite'}
            referrerPolicy="no-referrer"
            onError={() => setBannerImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div
            className={`absolute inset-0 ${
              season === 'winter'
                ? 'bg-gradient-to-br from-[#0F1E19] via-[#132C33] to-[#1A312A]'
                : 'bg-gradient-to-br from-[#0F1E19] via-[#1A312A] to-[#2D6A4F]'
            }`}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1E19]/92 via-[#0F1E19]/55 to-[#0F1E19]/20" />

        <div className="relative z-10 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-[#F8F5F0]">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#D4A373]">
              {activeSummaryParts.map((part, idx) => (
                <React.Fragment key={part}>
                  {idx > 0 && <span aria-hidden="true">·</span>}
                  <span>{part}</span>
                </React.Fragment>
              ))}
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight text-[#F8F5F0]">
              {phase === 'arrival' ? phaseLabels.arrival : phaseLabels.departure}
            </h2>
          </div>

          <div className="sm:text-right space-y-1.5 shrink-0 min-w-[160px]">
            <div className="flex sm:justify-end items-baseline gap-2">
              <span className="font-mono-num text-2xl font-bold text-[#E09F3E]">{progressPct}%</span>
              <span className="text-xs text-[#B7C4BE] font-mono-num">
                {doneCount}/{totalCount} {t.checklist.doneCount}
              </span>
            </div>
            <div className="w-full sm:w-44 h-2 rounded-full bg-[#0F1E19]/80 border border-[#D4A373]/25 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#E09F3E] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Collapsible Filter Card */}
      <section className="rounded-2xl border border-[#D4A373]/25 bg-[#1A312A]">
        <button
          type="button"
          onClick={() => setFiltersOpen((v) => !v)}
          aria-expanded={filtersOpen}
          className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left cursor-pointer"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <SlidersHorizontal className="w-4 h-4 text-[#E09F3E] shrink-0" />
            <span className="text-sm font-semibold text-[#F8F5F0] truncate">
              {t.filters.title}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B7C4BE] shrink-0">
            <span>{filtersOpen ? t.filters.collapse : t.filters.expand}</span>
            {filtersOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </span>
        </button>

        {filtersOpen && (
          <div className="px-5 pb-5 pt-1 border-t border-[#D4A373]/25 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 pt-3">
              {/* 1. Vehicle */}
              <div className="space-y-1.5">
                <span className="text-xs font-medium text-[#8FA39B] block">
                  {t.filters.vehicle}
                </span>
                <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#0F1E19] border border-[#D4A373]/20">
                  <button
                    type="button"
                    onClick={() => onChangeVehicle('caravan')}
                    className={`min-h-[40px] px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all whitespace-nowrap cursor-pointer ${
                      vehicle === 'caravan'
                        ? 'bg-[#244239] text-[#F8F5F0] shadow-sm'
                        : 'text-[#B7C4BE] hover:text-[#F8F5F0]'
                    }`}
                  >
                    <Caravan className="w-3.5 h-3.5 shrink-0 text-[#E09F3E]" />
                    <span>{t.filters.caravan}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeVehicle('motorhome')}
                    className={`min-h-[40px] px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all whitespace-nowrap cursor-pointer ${
                      vehicle === 'motorhome'
                        ? 'bg-[#244239] text-[#F8F5F0] shadow-sm'
                        : 'text-[#B7C4BE] hover:text-[#F8F5F0]'
                    }`}
                  >
                    <Truck className="w-3.5 h-3.5 shrink-0 text-[#E09F3E]" />
                    <span>{t.filters.motorhome}</span>
                  </button>
                </div>
              </div>

              {/* 2. Season */}
              <div className="space-y-1.5">
                <span className="text-xs font-medium text-[#8FA39B] block">
                  {t.filters.season}
                </span>
                <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#0F1E19] border border-[#D4A373]/20">
                  <button
                    type="button"
                    onClick={() => {
                      setBannerImgFailed(false);
                      onChangeSeason('summer');
                    }}
                    className={`min-h-[40px] px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all whitespace-nowrap cursor-pointer ${
                      season === 'summer'
                        ? 'bg-[#2D6A4F]/45 text-[#95D5B2] shadow-sm'
                        : 'text-[#B7C4BE] hover:text-[#F8F5F0]'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.filters.summer}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setBannerImgFailed(false);
                      onChangeSeason('winter');
                    }}
                    className={`min-h-[40px] px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all whitespace-nowrap cursor-pointer ${
                      season === 'winter'
                        ? 'bg-[#1E3A4C] text-sky-300 shadow-sm'
                        : 'text-[#B7C4BE] hover:text-[#F8F5F0]'
                    }`}
                  >
                    <Snowflake className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.filters.winter}</span>
                  </button>
                </div>
              </div>

              {/* 3. Camp Type */}
              <div className="space-y-1.5 md:col-span-2">
                <span className="text-xs font-medium text-[#8FA39B] block">
                  {t.filters.campType}
                </span>
                <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#0F1E19] border border-[#D4A373]/20">
                  {(
                    [
                      { id: 'overnight', title: t.filters.overnight, sub: t.filters.overnightSub },
                      { id: 'extended', title: t.filters.extended, sub: t.filters.extendedSub },
                      { id: 'seasonal', title: t.filters.seasonal, sub: t.filters.seasonalSub },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onChangeCampType(opt.id)}
                      className={`min-h-[44px] px-2 py-1.5 rounded-lg text-center transition-all cursor-pointer ${
                        campType === opt.id
                          ? 'bg-[#244239] text-[#F8F5F0] shadow-sm'
                          : 'text-[#B7C4BE] hover:text-[#F8F5F0]'
                      }`}
                    >
                      <span className="block text-xs font-semibold truncate">{opt.title}</span>
                      <span className="block text-[11px] text-[#8FA39B] truncate">
                        {opt.sub}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Row 2: Seasonal Mode (conditional) + Phase */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {campType === 'seasonal' && (
                <div className="space-y-1.5">
                  <span className="text-xs font-medium text-[#8FA39B] block">
                    {t.filters.seasonalMode}
                  </span>
                  <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#0F1E19] border border-[#D4A373]/20">
                    <button
                      type="button"
                      onClick={() => onChangeSeasonalMode('visit')}
                      className={`min-h-[40px] px-3 py-2 rounded-lg text-xs font-semibold transition-all truncate cursor-pointer ${
                        seasonalMode === 'visit'
                          ? 'bg-[#244239] text-[#F8F5F0] shadow-sm'
                          : 'text-[#B7C4BE] hover:text-[#F8F5F0]'
                      }`}
                    >
                      {t.filters.visitMode}
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeSeasonalMode('startEnd')}
                      className={`min-h-[40px] px-3 py-2 rounded-lg text-xs font-semibold transition-all truncate cursor-pointer ${
                        seasonalMode === 'startEnd'
                          ? 'bg-[#244239] text-[#F8F5F0] shadow-sm'
                          : 'text-[#B7C4BE] hover:text-[#F8F5F0]'
                      }`}
                    >
                      {t.filters.startEndMode}
                    </button>
                  </div>
                </div>
              )}

              <div className={`space-y-1.5 ${campType !== 'seasonal' ? 'md:col-span-2' : ''}`}>
                <span className="text-xs font-medium text-[#8FA39B] block">
                  {t.filters.phase}
                </span>
                <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#0F1E19] border border-[#D4A373]/20">
                  <button
                    type="button"
                    onClick={() => onChangePhase('arrival')}
                    className={`min-h-[42px] px-3 py-2 rounded-lg text-xs font-semibold transition-all truncate cursor-pointer ${
                      phase === 'arrival'
                        ? 'bg-[#E09F3E] text-[#0F1E19] shadow-sm'
                        : 'text-[#B7C4BE] hover:text-[#F8F5F0]'
                    }`}
                  >
                    {phaseLabels.arrival}
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangePhase('departure')}
                    className={`min-h-[42px] px-3 py-2 rounded-lg text-xs font-semibold transition-all truncate cursor-pointer ${
                      phase === 'departure'
                        ? 'bg-[#E09F3E] text-[#0F1E19] shadow-sm'
                        : 'text-[#B7C4BE] hover:text-[#F8F5F0]'
                    }`}
                  >
                    {phaseLabels.departure}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 100% Completion Celebration Banner (Moss Green positive state) */}
      {isAllDone && (
        <section
          role="status"
          className="rounded-2xl border border-[#40916C]/50 bg-[#2D6A4F]/30 p-5 flex items-start gap-4"
        >
          <div className="w-10 h-10 rounded-xl bg-[#40916C] text-[#F8F5F0] flex items-center justify-center shrink-0">
            <PartyPopper className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="font-display text-lg font-bold text-[#95D5B2]">
              {t.checklist.allDoneTitle}
            </h3>
            <p className="text-sm text-[#B7C4BE]">{t.checklist.allDoneSubtitle}</p>
          </div>
        </section>
      )}

      {/* Categorized Checklist Sections */}
      <div className="space-y-5">
        {CATEGORY_ORDER.filter((cat) => cat !== 'custom').map((catId) => {
          const items = groupedBuiltIn[catId];
          if (!items || items.length === 0) return null;
          const catDone = items.filter((i) => checkedSet.has(i.id)).length;

          return (
            <section
              key={catId}
              className="rounded-2xl border border-[#D4A373]/25 bg-[#1A312A] overflow-hidden"
            >
              <div className="px-5 py-3.5 border-b border-[#D4A373]/25 flex items-center justify-between gap-3">
                <h3 className="font-display text-base font-bold text-[#F8F5F0]">
                  {t.checklist.categories[catId]}
                </h3>
                <span className="text-xs font-mono-num text-[#D4A373]">
                  {catDone}/{items.length}
                </span>
              </div>

              <ul className="divide-y divide-[#D4A373]/15">
                {items.map((item) => {
                  const checked = checkedSet.has(item.id);
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => onToggleCheck(item.id)}
                        className="w-full min-h-[56px] px-5 py-3.5 flex items-start gap-3.5 text-left hover:bg-[#0F1E19]/40 transition-colors cursor-pointer"
                      >
                        <span
                          className={`mt-0.5 w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-colors ${
                            checked
                              ? 'bg-[#2D6A4F] border-[#40916C] text-[#F8F5F0]'
                              : 'border-[#D4A373]/40 bg-[#0F1E19]'
                          }`}
                        >
                          {checked && <Check className="w-4 h-4 stroke-[3]" />}
                        </span>
                        <span className="flex-1 min-w-0 space-y-1">
                          <span
                            className={`block text-[15px] leading-snug transition-colors ${
                              checked
                                ? 'line-through text-[#8FA39B]'
                                : 'text-[#F8F5F0] font-medium'
                            }`}
                          >
                            {item.text[lang]}
                          </span>

                          {(item.important || item.winterBadge) && (
                            <span className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs">
                              {item.important && (
                                <span className="inline-flex items-center gap-1 font-semibold text-[#E09F3E]">
                                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                                  <span>{t.checklist.importantBadge}</span>
                                </span>
                              )}
                              {item.winterBadge && (
                                <span className="inline-flex items-center gap-1 font-semibold text-sky-300">
                                  <Snowflake className="w-3.5 h-3.5 shrink-0" />
                                  <span>{t.checklist.winterBadge}</span>
                                </span>
                              )}
                            </span>
                          )}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}

        {/* Custom Items Category */}
        <section className="rounded-2xl border border-[#D4A373]/25 bg-[#1A312A] overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#D4A373]/25 flex items-center justify-between gap-3">
            <h3 className="font-display text-base font-bold text-[#F8F5F0]">
              {t.checklist.categories.custom}
            </h3>
            <span className="text-xs font-mono-num text-[#D4A373]">
              {visibleCustom.filter((c) => checkedSet.has(c.id)).length}/{visibleCustom.length}
            </span>
          </div>

          {visibleCustom.length > 0 ? (
            <ul className="divide-y divide-[#D4A373]/15">
              {visibleCustom.map((item) => {
                const checked = checkedSet.has(item.id);
                return (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-2 pr-3 hover:bg-[#0F1E19]/40 transition-colors"
                  >
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      onClick={() => onToggleCheck(item.id)}
                      className="flex-1 min-h-[56px] px-5 py-3.5 flex items-start gap-3.5 text-left cursor-pointer"
                    >
                      <span
                        className={`mt-0.5 w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-colors ${
                          checked
                            ? 'bg-[#2D6A4F] border-[#40916C] text-[#F8F5F0]'
                            : 'border-[#D4A373]/40 bg-[#0F1E19]'
                        }`}
                      >
                        {checked && <Check className="w-4 h-4 stroke-[3]" />}
                      </span>
                      <span className="flex-1 min-w-0 space-y-1">
                        <span
                          className={`block text-[15px] leading-snug ${
                            checked
                              ? 'line-through text-[#8FA39B]'
                              : 'text-[#F8F5F0] font-medium'
                          }`}
                        >
                          {item.text}
                        </span>
                        {item.important && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#E09F3E]">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            <span>{t.checklist.importantBadge}</span>
                          </span>
                        )}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteCustomItem(item.id)}
                      aria-label={t.checklist.deleteCustom}
                      className="min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center text-[#8FA39B] hover:text-rose-300 hover:bg-rose-500/15 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="px-5 py-4 text-sm text-[#8FA39B]">
              {t.checklist.emptyCustomHint}
            </p>
          )}

          {/* Add Custom Item Form */}
          <form
            onSubmit={handleSubmitCustom}
            className="p-4 sm:p-5 border-t border-[#D4A373]/25 bg-[#132620] space-y-3"
          >
            <label
              htmlFor="custom-item-input"
              className="block text-xs font-semibold text-[#B7C4BE]"
            >
              {t.checklist.addCustomTitle}
            </label>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                id="custom-item-input"
                type="text"
                maxLength={200}
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder={t.checklist.addCustomPlaceholder}
                className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D4A373]/25 bg-[#0F1E19] text-sm text-[#F8F5F0] placeholder:text-[#8FA39B] focus:outline-none focus:ring-2 focus:ring-[#E09F3E]"
              />
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setCustomImportant((v) => !v)}
                  aria-pressed={customImportant}
                  className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                    customImportant
                      ? 'border-[#E09F3E] bg-[#E09F3E]/15 text-[#E09F3E]'
                      : 'border-[#D4A373]/25 bg-[#1A312A] text-[#B7C4BE] hover:text-[#F8F5F0]'
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>{t.checklist.markImportant}</span>
                </button>
                <button
                  type="submit"
                  disabled={!customText.trim()}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#E09F3E] hover:bg-[#D4A373] text-[#0F1E19] text-xs font-bold inline-flex items-center gap-1.5 transition-colors disabled:opacity-45 whitespace-nowrap cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{t.checklist.addButton}</span>
                </button>
              </div>
            </div>
          </form>
        </section>
      </div>

      {/* Reset Controls */}
      <section className="pt-2 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setConfirmModal('view')}
          disabled={doneCount === 0}
          className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[#D4A373]/25 bg-[#1A312A] hover:border-[#E09F3E]/60 text-xs font-semibold text-[#F8F5F0] inline-flex items-center gap-2 transition-colors disabled:opacity-45 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4 text-[#D4A373]" />
          <span>{t.checklist.resetView}</span>
        </button>

        <button
          type="button"
          onClick={() => setConfirmModal('all')}
          disabled={checkedIds.length === 0}
          className="min-h-[44px] px-4 py-2.5 rounded-xl border border-[#D4A373]/25 bg-[#1A312A] hover:bg-rose-500/15 hover:border-rose-400/50 text-xs font-semibold text-rose-300 inline-flex items-center gap-2 transition-colors disabled:opacity-45 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>{t.checklist.resetAll}</span>
        </button>
      </section>

      {/* Confirmation Dialog */}
      {confirmModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setConfirmModal(null)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-[#D4A373]/25 bg-[#1A312A] text-[#F8F5F0] p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-lg font-bold text-[#F8F5F0]">
              {confirmModal === 'view'
                ? t.checklist.confirmResetViewTitle
                : t.checklist.confirmResetAllTitle}
            </h3>
            <p className="text-sm text-[#B7C4BE] leading-relaxed">
              {confirmModal === 'view'
                ? t.checklist.confirmResetViewBody
                : t.checklist.confirmResetAllBody}
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setConfirmModal(null)}
                className="min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold bg-[#0F1E19] border border-[#D4A373]/25 text-[#F8F5F0] hover:border-[#E09F3E]/60 transition-colors cursor-pointer"
              >
                {t.checklist.cancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirmModal === 'view') {
                    onResetCurrentView(allVisibleIds);
                  } else {
                    onResetAllChecks();
                  }
                  setConfirmModal(null);
                }}
                className="min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-500 text-white transition-colors cursor-pointer"
              >
                {t.checklist.confirm}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

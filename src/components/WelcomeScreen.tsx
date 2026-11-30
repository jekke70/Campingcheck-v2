import React from 'react';
import {
  ArrowRight,
  CheckSquare,
  Compass,
  Download,
  Gamepad2,
} from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import type { AppTab, LanguageCode } from '../types';
import { AppFooter, EcosystemSection } from './EcosystemSection';
import { LanguageSelector } from './LanguageSelector';

interface WelcomeScreenProps {
  t: TranslationBundle;
  lang: LanguageCode;
  authBusy: boolean;
  authError: string | null;
  onChangeLang: (lang: LanguageCode) => void;
  onContinueGuest: (initialTab?: AppTab) => void;
  onSignInGoogle: () => void;
  onOpenPrivacy: () => void;
  onOpenAbout: () => void;
  onOpenCoffee: () => void;
  showInstallButton: boolean;
  onInstallPWA: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  t,
  lang,
  authBusy,
  authError,
  onChangeLang,
  onContinueGuest,
  onSignInGoogle,
  onOpenPrivacy,
  onOpenAbout,
  onOpenCoffee,
  showInstallButton,
  onInstallPWA,
}) => {
  const scrollToEcosystem = () => {
    document.getElementById('crazy-camper-universe')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#0F1E19] text-[#F8F5F0]">
      {/* Compact Unified Top Bar */}
      <header className="sticky top-0 z-30 h-14 border-b border-[#D4A373]/25 bg-[#0F1E19]/92 backdrop-blur-md">
        <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 shrink-0">
            <img
              src="/icon.svg"
              alt="CampingCheck"
              className="w-8 h-8 rounded-xl border border-[#D4A373]/30 shrink-0"
            />
            <span className="font-display text-base sm:text-lg font-bold tracking-tight text-[#F8F5F0] whitespace-nowrap shrink-0">
              {t.appName}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {showInstallButton && (
              <button
                type="button"
                onClick={onInstallPWA}
                aria-label={t.menu.installApp}
                className="inline-flex items-center justify-center gap-1.5 min-h-[40px] min-w-[40px] px-2.5 sm:px-3.5 py-1.5 rounded-xl border border-[#D4A373]/30 bg-[#1A312A] hover:border-[#E09F3E]/60 text-xs font-semibold text-[#E09F3E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">{t.menu.installApp}</span>
              </button>
            )}
            <LanguageSelector lang={lang} onChange={onChangeLang} />
          </div>
        </div>
      </header>

      {/* Main Centered Scandinavian Hero + Quick Entry */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
        <section className="rounded-2xl border border-[#D4A373]/25 bg-[#1A312A] p-6 sm:p-10 text-center space-y-6">
          <div className="flex flex-col items-center space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-[#0F1E19] border border-[#D4A373]/30 flex items-center justify-center shadow-sm">
              <img src="/icon.svg" alt="CampingCheck" className="w-10 h-10 rounded-xl" />
            </div>
            <div className="space-y-1.5">
              <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#F8F5F0]">
                {t.brandTitle}
              </h1>
              <p className="text-sm sm:text-base font-medium text-[#E09F3E] max-w-2xl leading-relaxed">
                {t.headerSubtitle}
              </p>
            </div>
            <p className="text-sm sm:text-base text-[#B7C4BE] max-w-2xl leading-relaxed pt-1">
              {t.heroSubtitle}
            </p>
          </div>

          {/* 3 Quick Feature Tabs */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => onContinueGuest('checklist')}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0F1E19] border border-[#D4A373]/25 hover:border-[#E09F3E]/60 text-xs sm:text-sm font-semibold text-[#F8F5F0] inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
            >
              <CheckSquare className="w-4 h-4 text-[#E09F3E] shrink-0" />
              <span className="truncate">{t.tabs.checklist}</span>
            </button>
            <button
              type="button"
              onClick={() => onContinueGuest('slalom')}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0F1E19] border border-[#D4A373]/25 hover:border-[#E09F3E]/60 text-xs sm:text-sm font-semibold text-[#F8F5F0] inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Gamepad2 className="w-4 h-4 text-[#E09F3E] shrink-0" />
              <span className="truncate">{t.tabs.slalom}</span>
            </button>
            <button
              type="button"
              onClick={scrollToEcosystem}
              className="col-span-2 sm:col-span-1 min-h-[44px] px-4 py-2 rounded-xl bg-[#0F1E19] border border-[#D4A373]/25 hover:border-[#E09F3E]/60 text-xs sm:text-sm font-semibold text-[#F8F5F0] inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Compass className="w-4 h-4 text-[#E09F3E] shrink-0" />
              <span className="truncate">{t.tabs.moreApps}</span>
            </button>
          </div>

          {/* Primary Entry CTAs */}
          <div className="max-w-md mx-auto space-y-3 pt-2">
            <button
              type="button"
              onClick={() => onContinueGuest('checklist')}
              className="w-full min-h-[50px] px-5 py-3 rounded-xl bg-[#E09F3E] hover:bg-[#D4A373] text-[#0F1E19] font-bold text-base flex items-center justify-center gap-2.5 transition-colors active:scale-[0.99] cursor-pointer"
            >
              <span>{t.continueAsGuest}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={authBusy}
                onClick={onSignInGoogle}
                className="w-full min-h-[46px] px-4 py-2.5 rounded-xl border border-[#D4A373]/25 bg-[#0F1E19] hover:border-[#E09F3E]/60 text-[#F8F5F0] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <span className="truncate">{t.signInWithGoogle}</span>
              </button>

              {showInstallButton && (
                <button
                  type="button"
                  onClick={onInstallPWA}
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-xl border border-[#40916C]/50 bg-[#2D6A4F]/30 hover:bg-[#2D6A4F]/45 text-[#95D5B2] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span className="truncate">{t.menu.installApp}</span>
                </button>
              )}
            </div>

            {authError && (
              <p role="alert" className="text-xs text-rose-300 pt-1">
                {authError}
              </p>
            )}

            <div className="space-y-1 pt-1 text-xs text-[#8FA39B] leading-relaxed">
              <p>{t.guestHint}</p>
              <p>{t.syncHint}</p>
            </div>
          </div>
        </section>

        {/* Crazy Camper Ecosystem Corner */}
        <EcosystemSection t={t} />

        {/* Unified Footer */}
        <AppFooter
          t={t}
          onOpenAbout={onOpenAbout}
          onOpenPrivacy={onOpenPrivacy}
          onOpenCoffee={onOpenCoffee}
        />
      </main>
    </div>
  );
};

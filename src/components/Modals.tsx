import React from 'react';
import {
  ArrowLeft,
  Coffee,
  Download,
  ExternalLink,
  Heart,
  Monitor,
  Share,
  ShieldCheck,
  Smartphone,
  Tent,
  X,
} from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import { CAMPING_SWE_URL, DONATION_URL } from '../utils/storage';

interface AboutModalProps {
  open: boolean;
  t: TranslationBundle;
  onClose: () => void;
  onOpenPrivacy: () => void;
  onDonateClick: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({
  open,
  t,
  onClose,
  onOpenPrivacy,
  onDonateClick,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-[#D4A373]/25 bg-[#1A312A] text-[#F8F5F0] p-6 shadow-2xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/icon.svg"
              alt="CampingCheck"
              className="w-11 h-11 rounded-2xl border border-[#D4A373]/25 shrink-0"
            />
            <div>
              <h2 id="about-modal-title" className="font-display text-xl font-bold leading-tight text-[#F8F5F0]">
                {t.about.title}
              </h2>
              <p className="text-xs text-[#8FA39B] mt-0.5">
                {t.about.versionLabel} · campingcheck.crazycamper.org
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.about.close}
            className="min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center text-[#8FA39B] hover:bg-[#0F1E19] hover:text-[#F8F5F0] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-[#B7C4BE] leading-relaxed">
          {t.about.description}
        </p>

        <div className="pt-3 border-t border-[#D4A373]/20 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Tent className="w-4 h-4 text-[#E09F3E] shrink-0" />
              <span className="text-sm font-semibold text-[#F8F5F0]">
                {t.companion.name}
              </span>
            </div>
            <span className="text-[11px] text-[#8FA39B]">app.crazycamper.org</span>
          </div>
          <p className="text-xs text-[#B7C4BE] leading-relaxed">
            {t.companion.description}
          </p>
          <a
            href={CAMPING_SWE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[42px] px-4 py-2 rounded-xl border border-[#40916C]/50 bg-[#2D6A4F]/35 hover:bg-[#2D6A4F]/50 text-[#95D5B2] font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
          >
            <span>{t.companion.openButton}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="pt-2 border-t border-[#D4A373]/20 space-y-3">
          <p className="text-sm font-medium text-[#F8F5F0]">
            {t.about.developedBy}
          </p>
          <p className="text-xs text-[#8FA39B] leading-relaxed">
            {t.about.supportText}
          </p>
          <a
            href={DONATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onDonateClick}
            className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#E09F3E] hover:bg-[#D4A373] text-[#0F1E19] font-bold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <Heart className="w-4 h-4" />
            <span>{t.donate.buttonLabel}</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </a>
        </div>

        <div className="pt-2 border-t border-[#D4A373]/20 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenPrivacy();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4A373] hover:text-[#E09F3E] underline underline-offset-4 cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{t.about.privacyLink}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold border border-[#D4A373]/25 bg-[#0F1E19] text-[#F8F5F0] hover:border-[#E09F3E]/50 transition-colors cursor-pointer"
          >
            {t.about.close}
          </button>
        </div>
      </div>
    </div>
  );
};

interface PrivacyViewProps {
  t: TranslationBundle;
  mode: 'modal' | 'page';
  onClose: () => void;
}

export const PrivacyView: React.FC<PrivacyViewProps> = ({ t, mode, onClose }) => {
  const content = (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          {mode === 'page' && (
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4A373] hover:text-[#E09F3E] underline underline-offset-4 mb-2 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{t.privacy.backToApp}</span>
            </button>
          )}
          <h1 className="font-display text-2xl font-bold text-[#F8F5F0]">
            {t.privacy.title}
          </h1>
          <p className="text-xs text-[#8FA39B]">{t.privacy.updated}</p>
        </div>

        {mode === 'modal' && (
          <button
            type="button"
            onClick={onClose}
            aria-label={t.privacy.close}
            className="min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center text-[#8FA39B] hover:bg-[#0F1E19] hover:text-[#F8F5F0] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <p className="text-sm text-[#B7C4BE] leading-relaxed">
        {t.privacy.intro}
      </p>

      <div className="space-y-5">
        {t.privacy.sections.map((section) => (
          <section
            key={section.heading}
            className="pt-4 border-t border-[#D4A373]/20 space-y-1.5"
          >
            <h2 className="text-sm font-semibold text-[#F8F5F0]">
              {section.heading}
            </h2>
            <p className="text-sm text-[#B7C4BE] leading-relaxed">
              {section.body}
            </p>
          </section>
        ))}
      </div>

      <div className="pt-4 border-t border-[#D4A373]/20 flex items-center justify-between text-xs text-[#8FA39B]">
        <span>{t.about.developedBy}</span>
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-xl font-bold bg-[#E09F3E] text-[#0F1E19] hover:bg-[#D4A373] transition-colors cursor-pointer"
        >
          {mode === 'page' ? t.privacy.backToApp : t.privacy.close}
        </button>
      </div>
    </div>
  );

  if (mode === 'page') {
    return (
      <div className="min-h-dvh bg-[#0F1E19] text-[#F8F5F0] py-8 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto rounded-2xl border border-[#D4A373]/25 bg-[#1A312A] p-6 sm:p-8">
          {content}
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={t.privacy.title}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85dvh] overflow-y-auto rounded-2xl border border-[#D4A373]/25 bg-[#1A312A] text-[#F8F5F0] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {content}
      </div>
    </div>
  );
};

interface DonateBannerProps {
  visible: boolean;
  t: TranslationBundle;
  onDismiss: () => void;
  onDonateClick: () => void;
}

export const DonateBanner: React.FC<DonateBannerProps> = ({
  visible,
  t,
  onDismiss,
  onDonateClick,
}) => {
  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label={t.donate.bannerTitle}
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-40 transition-all duration-300"
    >
      <div className="rounded-2xl border border-[#D4A373]/30 bg-[#1A312A] shadow-2xl p-4 flex items-start gap-3.5">
        <div className="w-10 h-10 rounded-xl bg-[#E09F3E]/15 text-[#E09F3E] flex items-center justify-center shrink-0">
          <Coffee className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#F8F5F0] leading-snug">
              {t.donate.bannerTitle}
            </h3>
            <button
              type="button"
              onClick={onDismiss}
              aria-label={t.donate.dismiss}
              className="p-1 -m-1 rounded-lg text-[#8FA39B] hover:text-[#F8F5F0] hover:bg-[#0F1E19] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-[#B7C4BE] leading-relaxed">
            {t.donate.bannerBody}
          </p>
          <div className="flex items-center gap-2 pt-0.5">
            <a
              href={DONATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onDonateClick}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#E09F3E] hover:bg-[#D4A373] text-[#0F1E19] text-xs font-bold transition-colors whitespace-nowrap shrink-0"
            >
              <Heart className="w-3.5 h-3.5" />
              <span>{t.donate.bannerCta}</span>
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>
            <button
              type="button"
              onClick={onDismiss}
              className="px-3 py-2 rounded-xl text-xs font-medium text-[#8FA39B] hover:text-[#F8F5F0] hover:bg-[#0F1E19] transition-colors cursor-pointer"
            >
              {t.donate.dismiss}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface InstallGuideModalProps {
  open: boolean;
  t: TranslationBundle;
  isIOS: boolean;
  onClose: () => void;
}

export const InstallGuideModal: React.FC<InstallGuideModalProps> = ({
  open,
  t,
  isIOS,
  onClose,
}) => {
  if (!open) return null;

  const sections = isIOS
    ? [
        {
          id: 'ios',
          icon: Share,
          title: t.pwa.iosTitle,
          steps: [t.pwa.iosStep1, t.pwa.iosStep2],
        },
        {
          id: 'android',
          icon: Smartphone,
          title: t.pwa.androidTitle,
          steps: [t.pwa.androidStep1, t.pwa.androidStep2],
        },
        {
          id: 'desktop',
          icon: Monitor,
          title: t.pwa.desktopTitle,
          steps: [t.pwa.desktopStep1],
        },
      ]
    : [
        {
          id: 'android',
          icon: Smartphone,
          title: t.pwa.androidTitle,
          steps: [t.pwa.androidStep1, t.pwa.androidStep2],
        },
        {
          id: 'ios',
          icon: Share,
          title: t.pwa.iosTitle,
          steps: [t.pwa.iosStep1, t.pwa.iosStep2],
        },
        {
          id: 'desktop',
          icon: Monitor,
          title: t.pwa.desktopTitle,
          steps: [t.pwa.desktopStep1],
        },
      ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-guide-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md max-h-[88dvh] overflow-y-auto rounded-2xl border border-[#D4A373]/25 bg-[#1A312A] text-[#F8F5F0] p-6 shadow-2xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E09F3E]/15 text-[#E09F3E] flex items-center justify-center shrink-0">
              <Download className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 id="install-guide-title" className="font-display text-lg font-bold leading-tight text-[#F8F5F0]">
                {t.pwa.installModalTitle}
              </h3>
              <p className="text-xs text-[#B7C4BE] leading-relaxed">
                {t.pwa.installModalSubtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.pwa.close}
            className="p-2 -m-1 rounded-xl text-[#8FA39B] hover:text-[#F8F5F0] hover:bg-[#0F1E19] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="divide-y divide-[#D4A373]/20 border-y border-[#D4A373]/20">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <div key={section.id} className="py-3.5 space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#F8F5F0]">
                  <Icon className="w-4 h-4 text-[#E09F3E] shrink-0" />
                  <span>{section.title}</span>
                </div>
                <div className="space-y-1 pl-6 text-xs text-[#B7C4BE] leading-relaxed">
                  {section.steps.map((step) => (
                    <p key={step}>{step}</p>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-xs text-[#8FA39B] leading-relaxed">
          {t.pwa.offlineNote}
        </p>

        <button
          type="button"
          onClick={onClose}
          className="w-full min-h-[44px] rounded-xl bg-[#E09F3E] hover:bg-[#D4A373] text-[#0F1E19] text-sm font-bold transition-colors cursor-pointer"
        >
          {t.pwa.close}
        </button>
      </div>
    </div>
  );
};

interface CoffeeModalProps {
  open: boolean;
  t: TranslationBundle;
  onClose: () => void;
  onDonateClick: () => void;
}

export const CoffeeModal: React.FC<CoffeeModalProps> = ({
  open,
  t,
  onClose,
  onDonateClick,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="coffee-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-[#D4A373]/25 bg-[#1A312A] text-[#F8F5F0] p-6 shadow-2xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#E09F3E]/15 border border-[#D4A373]/30 text-[#E09F3E] flex items-center justify-center shrink-0">
              <Coffee className="w-5 h-5" />
            </div>
            <h2
              id="coffee-modal-title"
              className="font-display text-lg sm:text-xl font-bold leading-tight text-[#F8F5F0]"
            >
              {t.coffee.modalTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.coffee.close}
            className="min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center text-[#8FA39B] hover:bg-[#0F1E19] hover:text-[#F8F5F0] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-[#B7C4BE] leading-relaxed">
          {t.coffee.modalBody}
        </p>

        <div className="space-y-2.5 pt-1">
          <a
            href={DONATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              onDonateClick();
              onClose();
            }}
            className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#E09F3E] hover:bg-[#D4A373] text-[#0F1E19] font-bold text-sm flex items-center justify-center gap-2 text-center transition-colors"
          >
            <Coffee className="w-4 h-4 shrink-0" />
            <span>{t.coffee.ctaButton}</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold border border-[#D4A373]/25 bg-[#0F1E19] text-[#B7C4BE] hover:text-[#F8F5F0] hover:border-[#E09F3E]/50 transition-colors cursor-pointer"
          >
            {t.coffee.close}
          </button>
        </div>
      </div>
    </div>
  );
};

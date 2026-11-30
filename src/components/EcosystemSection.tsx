import React from 'react';
import {
  BookOpen,
  Brain,
  CheckSquare,
  Coffee,
  Dices,
  ExternalLink,
  Map,
  Scale,
  Tent,
  Truck,
  UtensilsCrossed,
  Zap,
} from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import { CAMPING_SWE_URL, CRAZY_CAMPER_PORTAL_URL } from '../utils/storage';

interface EcosystemSectionProps {
  t: TranslationBundle;
}

const APP_ICONS = {
  campsiteSwe: Map,
  resedagbok: BookOpen,
  batteri: Zap,
  koket: UtensilsCrossed,
  lastvikt: Scale,
  helgtips: Dices,
  campingCheck: CheckSquare,
  quiz: Brain,
  campingchefen: Tent,
  packnsurvive: Truck,
} as const;

export const EcosystemSection: React.FC<EcosystemSectionProps> = ({ t }) => {
  return (
    <section
      id="crazy-camper-universe"
      aria-labelledby="ecosystem-heading"
      className="pt-8 border-t border-[#D4A373]/25 space-y-5 scroll-mt-20"
    >
      <div className="space-y-1.5">
        <div className="flex items-center gap-2.5">
          <Tent className="w-5 h-5 text-[#E09F3E] shrink-0" />
          <h2
            id="ecosystem-heading"
            className="font-display text-xl sm:text-2xl font-bold text-[#F8F5F0]"
          >
            {t.ecosystem.title}
          </h2>
        </div>
        <p className="text-sm text-[#B7C4BE] max-w-2xl leading-relaxed">
          {t.ecosystem.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {t.ecosystem.apps.map((app) => {
          const Icon = APP_ICONS[app.id];
          if (app.active) {
            return (
              <button
                key={app.id}
                type="button"
                aria-current="page"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="text-left rounded-2xl border border-[#E09F3E]/65 bg-[#1A312A] p-4 sm:p-5 flex flex-col justify-between gap-3 transition-colors hover:border-[#E09F3E] cursor-pointer"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-9 h-9 rounded-xl bg-[#E09F3E] text-[#0F1E19] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-semibold text-[#95D5B2] whitespace-nowrap">
                      {t.ecosystem.activeLabel}
                    </span>
                  </div>
                  <h3 className="font-display text-sm sm:text-base font-bold text-[#F8F5F0] leading-snug">
                    {app.name}
                  </h3>
                  <p className="text-xs text-[#B7C4BE] leading-relaxed">
                    {app.description}
                  </p>
                </div>
                <span className="text-[11px] font-mono-num text-[#E09F3E] truncate">
                  campingcheck.crazycamper.org
                </span>
              </button>
            );
          }

          return (
            <a
              key={app.id}
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-[#D4A373]/25 bg-[#1A312A] hover:border-[#E09F3E]/60 hover:bg-[#1F3A32] p-4 sm:p-5 flex flex-col justify-between gap-3 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-9 h-9 rounded-xl bg-[#0F1E19] border border-[#D4A373]/25 text-[#E09F3E] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-[#8FA39B] group-hover:text-[#E09F3E] transition-colors shrink-0" />
                </div>
                <h3 className="font-display text-sm sm:text-base font-bold text-[#F8F5F0] group-hover:text-[#E09F3E] transition-colors leading-snug">
                  {app.name}
                </h3>
                <p className="text-xs text-[#B7C4BE] leading-relaxed">
                  {app.description}
                </p>
              </div>
              <span className="text-[11px] font-medium text-[#D4A373] group-hover:text-[#E09F3E] transition-colors">
                {t.ecosystem.openApp} →
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
};

interface AppFooterProps {
  t: TranslationBundle;
  onOpenAbout?: () => void;
  onOpenPrivacy: () => void;
  onOpenCoffee: () => void;
}

export const AppFooter: React.FC<AppFooterProps> = ({
  t,
  onOpenAbout,
  onOpenPrivacy,
  onOpenCoffee,
}) => {
  return (
    <footer className="mt-10 pt-6 pb-8 border-t border-[#D4A373]/25 space-y-5 text-xs text-[#8FA39B]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <span className="font-medium text-[#B7C4BE]">{t.footer.copyright}</span>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <a
            href={CRAZY_CAMPER_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#D4A373] hover:text-[#E09F3E] underline underline-offset-4 transition-colors whitespace-nowrap"
          >
            crazycamper.org
          </a>
          <a
            href={CAMPING_SWE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#D4A373] hover:text-[#E09F3E] underline underline-offset-4 transition-colors whitespace-nowrap"
          >
            {t.footer.campsiteSwe}
          </a>
          {onOpenAbout && (
            <button
              type="button"
              onClick={onOpenAbout}
              className="text-[#B7C4BE] hover:text-[#F8F5F0] underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
            >
              {t.menu.about}
            </button>
          )}
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="text-[#B7C4BE] hover:text-[#F8F5F0] underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
          >
            {t.menu.privacy}
          </button>
        </div>
      </div>

      <div className="pt-2 flex justify-center sm:justify-start">
        <button
          type="button"
          onClick={onOpenCoffee}
          className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl border border-[#D4A373]/35 bg-[#1A312A] hover:border-[#E09F3E] hover:bg-[#1F3A32] text-[#E09F3E] font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
        >
          <Coffee className="w-4 h-4 shrink-0" />
          <span>{t.coffee.footerButton}</span>
        </button>
      </div>
    </footer>
  );
};

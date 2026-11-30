import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  CheckSquare,
  Compass,
  Download,
  ExternalLink,
  Gamepad2,
  Heart,
  Info,
  LogIn,
  LogOut,
  Menu,
  ShieldCheck,
  Snowflake,
  Sun,
  Tent,
  WifiOff,
  X,
} from 'lucide-react';
import { ChecklistTab } from './components/ChecklistTab';
import { AppFooter, EcosystemSection } from './components/EcosystemSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LanguageSelector } from './components/LanguageSelector';
import { AboutModal, CoffeeModal, DonateBanner, InstallGuideModal, PrivacyView } from './components/Modals';
import { SlalomTab } from './components/SlalomTab';
import { WelcomeScreen } from './components/WelcomeScreen';
import { CHECKLIST_ITEMS } from './data/checklistItems';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { usePWAInstall } from './hooks/usePWAInstall';
import { TRANSLATIONS } from './i18n/translations';
import {
  addCustomItemToCloud,
  deleteCustomItemFromCloud,
  signInWithGoogle,
  signOutUser,
  subscribeCustomItems,
  subscribeToAuth,
  subscribeUserState,
  syncUserStateToCloud,
} from './services/firebase';
import type {
  AppTab,
  CampingAppState,
  CustomChecklistItem,
  LanguageCode,
} from './types';
import { CAMPING_SWE_URL, DONATION_URL, loadLocalState, saveLocalState } from './utils/storage';

function CampingCheckApp() {
  const [appState, setAppState] = useState<CampingAppState>(() => loadLocalState());
  const [activeTab, setActiveTab] = useState<AppTab>('checklist');
  const [isPrivacyRoute, setIsPrivacyRoute] = useState<boolean>(
    () => typeof window !== 'undefined' && window.location.pathname === '/privacy'
  );

  const [user, setUser] = useState<User | null>(null);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);
  const [installGuideOpen, setInstallGuideOpen] = useState(false);
  const [coffeeModalOpen, setCoffeeModalOpen] = useState(false);
  const [slalomPlaying, setSlalomPlaying] = useState(false);
  const [donateBannerVisible, setDonateBannerVisible] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const applyingCloudRef = useRef(false);
  const cloudInitializedRef = useRef(false);

  const isOnline = useOnlineStatus();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();

  const t = TRANSLATIONS[appState.lang];

  // Sync HTML attributes for dark Scandinavian palette, summer/winter theme, and document language
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('dark');
    root.setAttribute('data-season', appState.season);
    root.lang = appState.lang;
  }, [appState.season, appState.lang]);

  // Persist local state
  useEffect(() => {
    saveLocalState(appState);
  }, [appState]);

  // Handle browser back/forward for /privacy route
  useEffect(() => {
    const handlePopState = () => {
      setIsPrivacyRoute(window.location.pathname === '/privacy');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Close top-right menu on outside click / Escape
  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [menuOpen]);

  // Firebase Auth listener
  useEffect(() => {
    const unsub = subscribeToAuth((firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        setAppState((prev) => ({ ...prev, hasEntered: true }));
      } else {
        cloudInitializedRef.current = false;
      }
    });
    return unsub;
  }, []);

  // Firestore real-time sync when signed in
  useEffect(() => {
    if (!user) return;
    cloudInitializedRef.current = false;

    const unsubUser = subscribeUserState(
      user.uid,
      (cloud) => {
        if (cloud) {
          applyingCloudRef.current = true;
          setAppState((prev) => ({
            ...prev,
            hasEntered: true,
            lang: cloud.lang || prev.lang,
            colorMode: cloud.colorMode || prev.colorMode,
            vehicle: cloud.vehicle || prev.vehicle,
            campType: cloud.campType || prev.campType,
            season: cloud.season || prev.season,
            seasonalMode: cloud.seasonalMode || prev.seasonalMode,
            phase: cloud.phase || prev.phase,
            checkedIds: cloud.checkedIds,
            savedPin: cloud.savedPin,
            slalomHighScore: Math.max(prev.slalomHighScore, cloud.slalomHighScore),
          }));
          setTimeout(() => {
            applyingCloudRef.current = false;
          }, 50);
        } else {
          // First-time sign in: push local guest data to cloud
          void syncUserStateToCloud(user.uid, {
            lang: appState.lang,
            colorMode: appState.colorMode,
            vehicle: appState.vehicle,
            campType: appState.campType,
            season: appState.season,
            seasonalMode: appState.seasonalMode,
            phase: appState.phase,
            checkedIds: appState.checkedIds,
            savedPin: appState.savedPin,
            slalomHighScore: appState.slalomHighScore,
          });
          // Also upload any local custom items
          appState.customItems.forEach((item) => {
            void addCustomItemToCloud(user.uid, item);
          });
        }
        cloudInitializedRef.current = true;
      },
      (err) => {
        console.error('Cloud sync read error:', err);
      }
    );

    const unsubCustom = subscribeCustomItems(
      user.uid,
      (items) => {
        setAppState((prev) => ({ ...prev, customItems: items }));
      },
      (err) => {
        console.error('Custom items sync error:', err);
      }
    );

    return () => {
      unsubUser();
      unsubCustom();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.uid]);

  // Debounced cloud push when local state changes for signed-in user
  useEffect(() => {
    if (!user || !cloudInitializedRef.current || applyingCloudRef.current) return;
    const timer = setTimeout(() => {
      void syncUserStateToCloud(user.uid, {
        lang: appState.lang,
        colorMode: appState.colorMode,
        vehicle: appState.vehicle,
        campType: appState.campType,
        season: appState.season,
        seasonalMode: appState.seasonalMode,
        phase: appState.phase,
        checkedIds: appState.checkedIds,
        savedPin: appState.savedPin,
        slalomHighScore: appState.slalomHighScore,
      }).catch((e) => console.error('Cloud sync write error:', e));
    }, 350);

    return () => clearTimeout(timer);
  }, [
    user,
    appState.lang,
    appState.colorMode,
    appState.vehicle,
    appState.campType,
    appState.season,
    appState.seasonalMode,
    appState.phase,
    appState.checkedIds,
    appState.savedPin,
    appState.slalomHighScore,
  ]);

  // Donate banner cadence: first at 5 actions, +12 on dismiss, +25 on donate click.
  // Never during startup/welcome, never during active Slalom play.
  const recordMeaningfulAction = useCallback(() => {
    setAppState((prev) => {
      const nextCount = prev.donate.actionCount + 1;
      if (nextCount >= prev.donate.nextShowAt && !slalomPlaying) {
        setDonateBannerVisible(true);
      }
      return {
        ...prev,
        donate: {
          ...prev.donate,
          actionCount: nextCount,
        },
      };
    });
  }, [slalomPlaying]);

  const handleDismissDonateBanner = useCallback(() => {
    setDonateBannerVisible(false);
    setAppState((prev) => ({
      ...prev,
      donate: {
        actionCount: prev.donate.actionCount,
        nextShowAt: prev.donate.actionCount + 12,
      },
    }));
  }, []);

  const handleDonateClick = useCallback(() => {
    setDonateBannerVisible(false);
    setAppState((prev) => ({
      ...prev,
      donate: {
        actionCount: prev.donate.actionCount,
        nextShowAt: prev.donate.actionCount + 25,
      },
    }));
  }, []);

  const handleGoogleSignIn = async () => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      await signInWithGoogle();
      setMenuOpen(false);
    } catch {
      setAuthError(t.authError);
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOutUser();
      setMenuOpen(false);
    } catch {
      // ignore
    }
  };

  const handleInstallAction = async () => {
    setMenuOpen(false);
    if (isInstallable) {
      await install();
      return;
    }
    setInstallGuideOpen(true);
  };

  // Current checklist progress for the header indicator
  const headerProgress = useMemo(() => {
    const builtIn = CHECKLIST_ITEMS.filter((item) => {
      if (!item.vehicles.includes(appState.vehicle)) return false;
      if (!item.campTypes.includes(appState.campType)) return false;
      if (!item.seasons.includes(appState.season)) return false;
      if (!item.phases.includes(appState.phase)) return false;
      if (
        appState.campType === 'seasonal' &&
        item.seasonalModes &&
        !item.seasonalModes.includes(appState.seasonalMode)
      ) {
        return false;
      }
      return true;
    });
    const custom = appState.customItems.filter((item) => {
      if (item.vehicle !== appState.vehicle) return false;
      if (item.campType !== appState.campType) return false;
      if (item.season !== appState.season) return false;
      if (item.phase !== appState.phase) return false;
      if (appState.campType === 'seasonal' && item.seasonalMode !== appState.seasonalMode) {
        return false;
      }
      return true;
    });
    const ids = [...builtIn.map((i) => i.id), ...custom.map((c) => c.id)];
    const checkedSet = new Set(appState.checkedIds);
    const done = ids.filter((id) => checkedSet.has(id)).length;
    const total = ids.length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return { done, total, pct };
  }, [
    appState.vehicle,
    appState.campType,
    appState.season,
    appState.seasonalMode,
    appState.phase,
    appState.customItems,
    appState.checkedIds,
  ]);

  const handleToggleCheck = useCallback(
    (id: string) => {
      setAppState((prev) => {
        const exists = prev.checkedIds.includes(id);
        const nextChecked = exists
          ? prev.checkedIds.filter((c) => c !== id)
          : [...prev.checkedIds, id];
        return { ...prev, checkedIds: nextChecked };
      });
      recordMeaningfulAction();
    },
    [recordMeaningfulAction]
  );

  const handleAddCustomItem = useCallback(
    (text: string, important: boolean) => {
      const newItem: CustomChecklistItem = {
        id: `custom_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        text: text.trim().slice(0, 200),
        vehicle: appState.vehicle,
        campType: appState.campType,
        season: appState.season,
        seasonalMode: appState.seasonalMode,
        phase: appState.phase,
        important,
        createdAtMs: Date.now(),
      };
      setAppState((prev) => ({
        ...prev,
        customItems: [...prev.customItems, newItem],
      }));
      if (user) {
        void addCustomItemToCloud(user.uid, newItem).catch((e) =>
          console.error('Add custom item cloud error:', e)
        );
      }
      recordMeaningfulAction();
    },
    [
      appState.vehicle,
      appState.campType,
      appState.season,
      appState.seasonalMode,
      appState.phase,
      user,
      recordMeaningfulAction,
    ]
  );

  const handleDeleteCustomItem = useCallback(
    (id: string) => {
      setAppState((prev) => ({
        ...prev,
        customItems: prev.customItems.filter((item) => item.id !== id),
        checkedIds: prev.checkedIds.filter((cid) => cid !== id),
      }));
      if (user) {
        void deleteCustomItemFromCloud(user.uid, id).catch((e) =>
          console.error('Delete custom item cloud error:', e)
        );
      }
    },
    [user]
  );

  const handleResetCurrentView = useCallback((visibleIds: string[]) => {
    const visibleSet = new Set(visibleIds);
    setAppState((prev) => ({
      ...prev,
      checkedIds: prev.checkedIds.filter((id) => !visibleSet.has(id)),
    }));
  }, []);

  const handleResetAllChecks = useCallback(() => {
    setAppState((prev) => ({
      ...prev,
      checkedIds: [],
    }));
  }, []);

  const handleNewHighScore = useCallback((score: number) => {
    setAppState((prev) => ({
      ...prev,
      slalomHighScore: Math.max(prev.slalomHighScore, score),
    }));
  }, []);

  const handleTabSwitch = (next: AppTab) => {
    if (next === activeTab) return;
    setActiveTab(next);
    recordMeaningfulAction();
  };

  const handleChangeLang = (lang: LanguageCode) => {
    setAppState((prev) => ({ ...prev, lang }));
  };

  const scrollToEcosystem = () => {
    setMenuOpen(false);
    document.getElementById('crazy-camper-universe')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Dedicated standalone /privacy route
  if (isPrivacyRoute) {
    return (
      <PrivacyView
        t={t}
        mode="page"
        onClose={() => {
          window.history.pushState({}, '', '/');
          setIsPrivacyRoute(false);
        }}
      />
    );
  }

  // Welcome Screen (Guest or Optional Google Sign-In)
  if (!appState.hasEntered && !user) {
    return (
      <>
        <WelcomeScreen
          t={t}
          lang={appState.lang}
          authBusy={authBusy}
          authError={authError}
          onChangeLang={handleChangeLang}
          onContinueGuest={(initialTab) => {
            if (initialTab) setActiveTab(initialTab);
            setAppState((prev) => ({ ...prev, hasEntered: true }));
          }}
          onSignInGoogle={() => void handleGoogleSignIn()}
          onOpenPrivacy={() => setPrivacyModalOpen(true)}
          onOpenAbout={() => setAboutOpen(true)}
          onOpenCoffee={() => setCoffeeModalOpen(true)}
          showInstallButton={!isInstalled}
          onInstallPWA={() => void handleInstallAction()}
        />
        <AboutModal
          open={aboutOpen}
          t={t}
          onClose={() => setAboutOpen(false)}
          onOpenPrivacy={() => setPrivacyModalOpen(true)}
          onDonateClick={handleDonateClick}
        />
        <CoffeeModal
          open={coffeeModalOpen}
          t={t}
          onClose={() => setCoffeeModalOpen(false)}
          onDonateClick={handleDonateClick}
        />
        {privacyModalOpen && (
          <PrivacyView t={t} mode="modal" onClose={() => setPrivacyModalOpen(false)} />
        )}
        <InstallGuideModal
          open={installGuideOpen}
          t={t}
          isIOS={isIOS}
          onClose={() => setInstallGuideOpen(false)}
        />
      </>
    );
  }

  const navItems: Array<{ id: AppTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'checklist', label: t.tabs.checklist, icon: CheckSquare },
    { id: 'slalom', label: t.tabs.slalom, icon: Gamepad2 },
  ];

  return (
    <div className="min-h-dvh flex flex-col bg-[#0F1E19] text-[#F8F5F0]">
      {/* Compact Sticky Top Utility Bar (<= 56px on mobile) */}
      <header className="sticky top-0 z-30 h-14 border-b border-[#D4A373]/25 bg-[#0F1E19]/92 backdrop-blur-md">
        <div className="w-full max-w-5xl mx-auto px-3 sm:px-6 h-full flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="/icon.svg"
              alt="CampingCheck"
              className="w-8 h-8 rounded-xl border border-[#D4A373]/30 shrink-0"
            />
            <span className="font-display text-base sm:text-lg font-bold tracking-tight text-[#F8F5F0] whitespace-nowrap truncate">
              {t.appName}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {!isInstalled && (
              <button
                type="button"
                onClick={() => void handleInstallAction()}
                aria-label={t.menu.installApp}
                title={t.menu.installApp}
                className="inline-flex items-center justify-center gap-1.5 min-h-[40px] min-w-[40px] px-2.5 sm:px-3 py-1.5 rounded-xl border border-[#D4A373]/30 bg-[#1A312A] hover:border-[#E09F3E]/60 text-[#E09F3E] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">{t.menu.installApp}</span>
              </button>
            )}

            <LanguageSelector lang={appState.lang} onChange={handleChangeLang} />

            {/* Top-Right Dropdown Menu */}
            <div ref={menuRef} className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-label={t.menu.openMenu}
                className="inline-flex items-center gap-1.5 min-h-[40px] min-w-[40px] px-2.5 sm:px-3 py-1.5 rounded-xl border border-[#D4A373]/30 bg-[#1A312A] hover:border-[#E09F3E]/60 text-xs font-semibold text-[#F8F5F0] transition-colors justify-center cursor-pointer"
              >
                {menuOpen ? <X className="w-4 h-4 text-[#E09F3E]" /> : <Menu className="w-4 h-4 text-[#E09F3E]" />}
                <span className="hidden sm:inline">{t.menu.openMenu}</span>
              </button>

              {menuOpen && (
                <div className="absolute right-0 top-full mt-2 z-50 w-64 rounded-2xl border border-[#D4A373]/30 bg-[#1A312A] shadow-2xl py-2 text-sm">
                  {/* Account Section */}
                  <div className="px-4 py-2.5 border-b border-[#D4A373]/20 space-y-2">
                    <p className="text-xs font-semibold text-[#8FA39B]">
                      {t.menu.account}
                    </p>
                    {user ? (
                      <div className="space-y-2">
                        <p className="text-xs font-medium text-[#F8F5F0] truncate">
                          {t.signedInAs}: {user.displayName || user.email}
                        </p>
                        <button
                          type="button"
                          onClick={() => void handleSignOut()}
                          className="w-full min-h-[38px] px-3 py-1.5 rounded-xl border border-[#D4A373]/25 bg-[#0F1E19] hover:border-[#E09F3E]/50 text-xs font-semibold text-[#F8F5F0] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          <span>{t.signOut}</span>
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <p className="text-xs text-[#B7C4BE]">
                          {t.guestModeLabel}
                        </p>
                        <button
                          type="button"
                          disabled={authBusy}
                          onClick={() => void handleGoogleSignIn()}
                          className="w-full min-h-[38px] px-3 py-1.5 rounded-xl bg-[#E09F3E] hover:bg-[#D4A373] text-[#0F1E19] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors disabled:opacity-60 cursor-pointer"
                        >
                          <LogIn className="w-3.5 h-3.5" />
                          <span>{t.signInWithGoogle}</span>
                        </button>
                      </div>
                    )}
                    {authError && (
                      <p className="text-[11px] text-rose-300">{authError}</p>
                    )}
                  </div>

                  {/* Always-visible Stripe Donate link */}
                  <div className="py-1 border-b border-[#D4A373]/20">
                    <a
                      href={DONATION_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        setMenuOpen(false);
                        handleDonateClick();
                      }}
                      className="w-full px-4 py-2.5 flex items-center justify-between text-[#E09F3E] hover:bg-[#0F1E19]/70 font-semibold transition-colors"
                    >
                      <span className="flex items-center gap-2.5">
                        <Heart className="w-4 h-4" />
                        <span>{t.menu.donate}</span>
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-75" />
                    </a>
                  </div>

                  {/* Companion App & Crazy Camper Universe */}
                  <div className="py-1 border-b border-[#D4A373]/20">
                    <button
                      type="button"
                      onClick={scrollToEcosystem}
                      className="w-full px-4 py-2.5 flex items-center gap-2.5 text-[#F8F5F0] hover:bg-[#0F1E19]/70 transition-colors cursor-pointer text-left"
                    >
                      <Compass className="w-4 h-4 text-[#E09F3E] shrink-0" />
                      <span className="font-semibold">{t.tabs.moreApps}</span>
                    </button>

                    <a
                      href={CAMPING_SWE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMenuOpen(false)}
                      className="w-full px-4 py-2.5 flex items-start justify-between gap-2 text-[#F8F5F0] hover:bg-[#0F1E19]/70 transition-colors"
                    >
                      <span className="flex items-start gap-2.5 min-w-0">
                        <Tent className="w-4 h-4 text-[#E09F3E] shrink-0 mt-0.5" />
                        <span className="min-w-0">
                          <span className="block font-semibold leading-tight">
                            {t.companion.name}
                          </span>
                          <span className="block text-[11px] text-[#8FA39B] leading-snug mt-0.5">
                            {t.companion.shortDesc}
                          </span>
                        </span>
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#8FA39B] shrink-0 mt-0.5" />
                    </a>
                  </div>

                  {/* App Links: Install, About, Privacy */}
                  <div className="py-1">
                    {!isInstalled && (
                      <button
                        type="button"
                        onClick={() => void handleInstallAction()}
                        className="w-full px-4 py-2.5 flex items-center gap-2.5 text-[#F8F5F0] hover:bg-[#0F1E19]/70 transition-colors cursor-pointer"
                      >
                        <Download className="w-4 h-4 text-[#E09F3E] shrink-0" />
                        <span>{t.menu.installApp}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        setAboutOpen(true);
                      }}
                      className="w-full px-4 py-2.5 flex items-center gap-2.5 text-[#F8F5F0] hover:bg-[#0F1E19]/70 transition-colors cursor-pointer"
                    >
                      <Info className="w-4 h-4 text-[#8FA39B]" />
                      <span>{t.menu.about}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        setPrivacyModalOpen(true);
                      }}
                      className="w-full px-4 py-2.5 flex items-center gap-2.5 text-[#F8F5F0] hover:bg-[#0F1E19]/70 transition-colors cursor-pointer"
                    >
                      <ShieldCheck className="w-4 h-4 text-[#8FA39B]" />
                      <span>{t.menu.privacy}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Scrollable Content */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-5 sm:py-7 space-y-6">
        {/* Centered Compact Scandinavian App Hero & Quick Tabs */}
        <section className="rounded-2xl border border-[#D4A373]/25 bg-[#1A312A] p-4 sm:p-6 space-y-4">
          <div className="flex flex-col items-center text-center space-y-2">
            <div className="flex items-center gap-3">
              <img
                src="/icon.svg"
                alt="CampingCheck"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl border border-[#D4A373]/30 shrink-0"
              />
              <h1 className="font-display text-xl sm:text-3xl font-bold tracking-tight text-[#F8F5F0]">
                {t.brandTitle}
              </h1>
            </div>
            <p className="text-xs sm:text-sm font-medium text-[#E09F3E] max-w-2xl leading-relaxed">
              {t.headerSubtitle}
            </p>
          </div>

          {/* Inline Summer/Winter Season Switcher + Checklist Progress Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1 pb-1 border-y border-[#D4A373]/15 py-3">
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#0F1E19] border border-[#D4A373]/20 self-center sm:self-auto">
              <button
                type="button"
                onClick={() => setAppState((prev) => ({ ...prev, season: 'summer' }))}
                className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                  appState.season === 'summer'
                    ? 'bg-[#E09F3E] text-[#0F1E19]'
                    : 'text-[#B7C4BE] hover:text-[#F8F5F0]'
                }`}
              >
                <Sun className="w-3.5 h-3.5 shrink-0" />
                <span>{t.theme.summer}</span>
              </button>
              <button
                type="button"
                onClick={() => setAppState((prev) => ({ ...prev, season: 'winter' }))}
                className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                  appState.season === 'winter'
                    ? 'bg-[#E09F3E] text-[#0F1E19]'
                    : 'text-[#B7C4BE] hover:text-[#F8F5F0]'
                }`}
              >
                <Snowflake className="w-3.5 h-3.5 shrink-0" />
                <span>{t.theme.winter}</span>
              </button>
            </div>

            <div className="flex items-center gap-3 flex-1 sm:max-w-xs justify-center sm:justify-end">
              <div className="flex-1 h-2.5 rounded-full bg-[#0F1E19] border border-[#D4A373]/20 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#E09F3E] transition-all duration-300"
                  style={{ width: `${headerProgress.pct}%` }}
                />
              </div>
              <span className="font-mono-num text-xs font-bold text-[#F8F5F0] whitespace-nowrap shrink-0">
                {headerProgress.done}/{headerProgress.total} ({headerProgress.pct}%)
              </span>
            </div>
          </div>

          {/* 3 Quick Feature Tabs */}
          <nav aria-label="Primary" className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleTabSwitch(item.id)}
                  className={`min-h-[44px] px-3.5 py-2.5 rounded-xl flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#E09F3E] text-[#0F1E19]'
                      : 'border border-[#D4A373]/25 bg-[#0F1E19] text-[#F8F5F0] hover:border-[#E09F3E]/60'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#0F1E19]' : 'text-[#E09F3E]'}`} />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={scrollToEcosystem}
              className="col-span-2 sm:col-span-1 min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#D4A373]/25 bg-[#0F1E19] text-[#F8F5F0] hover:border-[#E09F3E]/60 flex items-center justify-center gap-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <Compass className="w-4 h-4 text-[#E09F3E] shrink-0" />
              <span className="truncate">{t.tabs.moreApps}</span>
            </button>
          </nav>
        </section>

        {/* Active Tab View */}
        {activeTab === 'checklist' && (
          <ChecklistTab
            t={t}
            lang={appState.lang}
            vehicle={appState.vehicle}
            campType={appState.campType}
            season={appState.season}
            seasonalMode={appState.seasonalMode}
            phase={appState.phase}
            checkedIds={appState.checkedIds}
            customItems={appState.customItems}
            onChangeVehicle={(vehicle) => setAppState((p) => ({ ...p, vehicle }))}
            onChangeCampType={(campType) => setAppState((p) => ({ ...p, campType }))}
            onChangeSeason={(season) => setAppState((p) => ({ ...p, season }))}
            onChangeSeasonalMode={(seasonalMode) => setAppState((p) => ({ ...p, seasonalMode }))}
            onChangePhase={(phase) => setAppState((p) => ({ ...p, phase }))}
            onToggleCheck={handleToggleCheck}
            onAddCustomItem={handleAddCustomItem}
            onDeleteCustomItem={handleDeleteCustomItem}
            onResetCurrentView={handleResetCurrentView}
            onResetAllChecks={handleResetAllChecks}
          />
        )}

        {activeTab === 'slalom' && (
          <SlalomTab
            t={t}
            season={appState.season}
            defaultVehicle={appState.vehicle}
            highScore={appState.slalomHighScore}
            onNewHighScore={handleNewHighScore}
            onRunFinished={recordMeaningfulAction}
            onPlayingStateChange={setSlalomPlaying}
          />
        )}

        {/* Shared Game & App Ecosystem Corner */}
        <EcosystemSection t={t} />

        {/* Unified Footer */}
        <AppFooter
          t={t}
          onOpenAbout={() => setAboutOpen(true)}
          onOpenPrivacy={() => setPrivacyModalOpen(true)}
          onOpenCoffee={() => setCoffeeModalOpen(true)}
        />
      </main>

      {/* Offline Indicator */}
      {!isOnline && (
        <div
          role="status"
          className="fixed top-16 left-4 right-4 sm:left-auto sm:right-6 z-40 rounded-xl bg-[#E09F3E] text-[#0F1E19] px-3.5 py-2 text-xs font-bold shadow-lg inline-flex items-center gap-2"
        >
          <WifiOff className="w-4 h-4 shrink-0" />
          <span>{t.pwa.offlineBanner}</span>
        </div>
      )}

      {/* Subtle Floating Donate Banner (never during active Slalom play) */}
      <DonateBanner
        visible={donateBannerVisible && !slalomPlaying}
        t={t}
        onDismiss={handleDismissDonateBanner}
        onDonateClick={handleDonateClick}
      />

      {/* Modals */}
      <AboutModal
        open={aboutOpen}
        t={t}
        onClose={() => setAboutOpen(false)}
        onOpenPrivacy={() => setPrivacyModalOpen(true)}
        onDonateClick={handleDonateClick}
      />

      <CoffeeModal
        open={coffeeModalOpen}
        t={t}
        onClose={() => setCoffeeModalOpen(false)}
        onDonateClick={handleDonateClick}
      />

      {privacyModalOpen && (
        <PrivacyView t={t} mode="modal" onClose={() => setPrivacyModalOpen(false)} />
      )}

      <InstallGuideModal
        open={installGuideOpen}
        t={t}
        isIOS={isIOS}
        onClose={() => setInstallGuideOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <CampingCheckApp />
    </ErrorBoundary>
  );
}

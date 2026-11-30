import type { CampingAppState } from '../types';

const DEFAULT_DONATION_URL = 'https://buy.stripe.com/7sYcN7e8Fci0erV4NZasg00';
const ENV_DONATION_URL = (import.meta.env.VITE_DONATION_URL as string | undefined)?.trim();

export const DONATION_URL =
  ENV_DONATION_URL && /^https?:\/\//i.test(ENV_DONATION_URL)
    ? ENV_DONATION_URL
    : DEFAULT_DONATION_URL;
export const STRIPE_DONATE_URL = DONATION_URL;
export const CAMPING_SWE_URL = 'https://app.crazycamper.org';
export const CRAZY_CAMPER_PORTAL_URL = 'https://crazycamper.org';
const STORAGE_KEY = 'campingcheck_state_v1';

export const DEFAULT_APP_STATE: CampingAppState = {
  hasEntered: false,
  lang: 'sv',
  colorMode: 'dark',
  vehicle: 'caravan',
  campType: 'extended',
  season: 'summer',
  seasonalMode: 'visit',
  phase: 'arrival',
  checkedIds: [],
  customItems: [],
  savedPin: null,
  slalomHighScore: 0,
  donate: {
    actionCount: 0,
    nextShowAt: 5,
  },
};

export function loadLocalState(): CampingAppState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_APP_STATE;
    const parsed = JSON.parse(raw) as Partial<CampingAppState>;
    return {
      ...DEFAULT_APP_STATE,
      ...parsed,
      checkedIds: Array.isArray(parsed.checkedIds) ? parsed.checkedIds : [],
      customItems: Array.isArray(parsed.customItems) ? parsed.customItems : [],
      donate: {
        actionCount:
          typeof parsed.donate?.actionCount === 'number' ? parsed.donate.actionCount : 0,
        nextShowAt:
          typeof parsed.donate?.nextShowAt === 'number' ? parsed.donate.nextShowAt : 5,
      },
    };
  } catch {
    return DEFAULT_APP_STATE;
  }
}

export function saveLocalState(state: CampingAppState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors in private browsing
  }
}

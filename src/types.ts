export type LanguageCode = 'sv' | 'de' | 'en' | 'es' | 'fr' | 'nl' | 'it';

export type ColorMode = 'light' | 'dark';
export type SeasonType = 'summer' | 'winter';
export type VehicleType = 'caravan' | 'motorhome';
export type CampType = 'overnight' | 'extended' | 'seasonal';
export type SeasonalMode = 'visit' | 'startEnd';
export type PhaseType = 'arrival' | 'departure';
export type AppTab = 'checklist' | 'slalom';

export type ChecklistCategoryId =
  | 'pitchSetup'
  | 'seasonalSetup'
  | 'utilities'
  | 'heatingWinter'
  | 'interiorGear'
  | 'hitchSafety'
  | 'custom';

export interface ChecklistItemDef {
  id: string;
  category: Exclude<ChecklistCategoryId, 'custom'>;
  vehicles: VehicleType[];
  campTypes: CampType[];
  seasons: SeasonType[];
  seasonalModes?: SeasonalMode[]; // applies when campType === 'seasonal'
  phases: PhaseType[];
  important?: boolean;
  winterBadge?: boolean;
  text: Record<LanguageCode, string>;
}

export interface CustomChecklistItem {
  id: string;
  text: string;
  vehicle: VehicleType;
  campType: CampType;
  season: SeasonType;
  seasonalMode: SeasonalMode;
  phase: PhaseType;
  important: boolean;
  createdAtMs: number;
}

export interface SavedPin {
  lat: number;
  lng: number;
  label: string;
}

export interface DonateState {
  actionCount: number;
  nextShowAt: number;
}

export interface CampingAppState {
  hasEntered: boolean;
  lang: LanguageCode;
  colorMode: ColorMode;
  vehicle: VehicleType;
  campType: CampType;
  season: SeasonType;
  seasonalMode: SeasonalMode;
  phase: PhaseType;
  checkedIds: string[];
  customItems: CustomChecklistItem[];
  savedPin: SavedPin | null;
  slalomHighScore: number;
  donate: DonateState;
}

import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getFirestore,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
  type Unsubscribe,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import type {
  CampType,
  ColorMode,
  CustomChecklistItem,
  LanguageCode,
  PhaseType,
  SavedPin,
  SeasonalMode,
  SeasonType,
  VehicleType,
} from '../types';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid ?? null,
      email: auth.currentUser?.email ?? null,
      emailVerified: auth.currentUser?.emailVerified ?? null,
      isAnonymous: auth.currentUser?.isAnonymous ?? null,
      tenantId: auth.currentUser?.tenantId ?? null,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
void testConnection();

export function subscribeToAuth(callback: (user: User | null) => void): Unsubscribe {
  return onAuthStateChanged(auth, callback);
}

export async function signInWithGoogle(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutUser(): Promise<void> {
  await signOut(auth);
}

export interface CloudUserPayload {
  lang: LanguageCode;
  colorMode: ColorMode;
  vehicle: VehicleType;
  campType: CampType;
  season: SeasonType;
  seasonalMode: SeasonalMode;
  phase: PhaseType;
  checkedIds: string[];
  savedPin: SavedPin | null;
  slalomHighScore: number;
}

const VALID_ID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;

function sanitizeCheckedIds(ids: string[]): string[] {
  const unique = Array.from(new Set(ids)).filter(
    (id) => typeof id === 'string' && id.length > 0 && id.length <= 128
  );
  return unique.slice(0, 300);
}

function clampLat(lat: number): number {
  if (!Number.isFinite(lat)) return 0;
  return Math.max(-90, Math.min(90, lat));
}

function clampLng(lng: number): number {
  if (!Number.isFinite(lng)) return 0;
  return Math.max(-180, Math.min(180, lng));
}

function clampScore(score: number): number {
  if (!Number.isFinite(score)) return 0;
  return Math.max(0, Math.min(100000, Math.floor(score)));
}

export async function syncUserStateToCloud(
  uid: string,
  payload: CloudUserPayload
): Promise<void> {
  if (!VALID_ID_REGEX.test(uid)) return;
  const userPath = `users/${uid}`;
  const ref = doc(db, 'users', uid);

  const sanitizedChecked = sanitizeCheckedIds(payload.checkedIds);
  const hasPin = Boolean(payload.savedPin);
  const pinLat = hasPin && payload.savedPin ? clampLat(payload.savedPin.lat) : 0;
  const pinLng = hasPin && payload.savedPin ? clampLng(payload.savedPin.lng) : 0;
  const pinLabel =
    hasPin && payload.savedPin ? payload.savedPin.label.trim().slice(0, 160) : '';
  const slalomHighScore = clampScore(payload.slalomHighScore);

  try {
    const existingSnap = await getDoc(ref);
    if (!existingSnap.exists()) {
      await setDoc(ref, {
        ownerId: uid,
        lang: payload.lang,
        colorMode: payload.colorMode,
        vehicle: payload.vehicle,
        campType: payload.campType,
        season: payload.season,
        seasonalMode: payload.seasonalMode,
        phase: payload.phase,
        checkedIds: sanitizedChecked,
        hasPin,
        pinLat,
        pinLng,
        pinLabel,
        slalomHighScore,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        lang: payload.lang,
        colorMode: payload.colorMode,
        vehicle: payload.vehicle,
        campType: payload.campType,
        season: payload.season,
        seasonalMode: payload.seasonalMode,
        phase: payload.phase,
        checkedIds: sanitizedChecked,
        hasPin,
        pinLat,
        pinLng,
        pinLabel,
        slalomHighScore,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, userPath);
  }
}

export function subscribeUserState(
  uid: string,
  onData: (data: CloudUserPayload | null) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const userPath = `users/${uid}`;
  const ref = doc(db, 'users', uid);
  return onSnapshot(
    ref,
    (snap) => {
      if (!snap.exists()) {
        onData(null);
        return;
      }
      const d = snap.data();
      const savedPin: SavedPin | null = d.hasPin
        ? {
            lat: Number(d.pinLat) || 0,
            lng: Number(d.pinLng) || 0,
            label: typeof d.pinLabel === 'string' ? d.pinLabel : '',
          }
        : null;
      onData({
        lang: d.lang,
        colorMode: d.colorMode,
        vehicle: d.vehicle,
        campType: d.campType,
        season: d.season,
        seasonalMode: d.seasonalMode,
        phase: d.phase,
        checkedIds: Array.isArray(d.checkedIds) ? d.checkedIds : [],
        savedPin,
        slalomHighScore: Number(d.slalomHighScore) || 0,
      });
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, userPath);
      } catch (e) {
        onError?.(e instanceof Error ? e : new Error(String(e)));
      }
    }
  );
}

export function subscribeCustomItems(
  uid: string,
  onItems: (items: CustomChecklistItem[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = `users/${uid}/customItems`;
  const q = query(collection(db, 'users', uid, 'customItems'), where('ownerId', '==', uid));
  return onSnapshot(
    q,
    (snap) => {
      const items: CustomChecklistItem[] = snap.docs.map((docSnap) => {
        const d = docSnap.data();
        const ts = d.createdAt as Timestamp | undefined;
        return {
          id: docSnap.id,
          text: String(d.text ?? ''),
          vehicle: d.vehicle as VehicleType,
          campType: d.campType as CampType,
          season: d.season as SeasonType,
          seasonalMode: d.seasonalMode as SeasonalMode,
          phase: d.phase as PhaseType,
          important: Boolean(d.important),
          createdAtMs: ts && typeof ts.toMillis === 'function' ? ts.toMillis() : Date.now(),
        };
      });
      items.sort((a, b) => a.createdAtMs - b.createdAtMs);
      onItems(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (e) {
        onError?.(e instanceof Error ? e : new Error(String(e)));
      }
    }
  );
}

export async function addCustomItemToCloud(
  uid: string,
  item: CustomChecklistItem
): Promise<void> {
  if (!VALID_ID_REGEX.test(uid) || !VALID_ID_REGEX.test(item.id)) return;
  const trimmed = item.text.trim().slice(0, 200);
  if (!trimmed) return;
  const path = `users/${uid}/customItems/${item.id}`;
  try {
    await setDoc(doc(db, 'users', uid, 'customItems', item.id), {
      ownerId: uid,
      text: trimmed,
      vehicle: item.vehicle,
      campType: item.campType,
      season: item.season,
      seasonalMode: item.seasonalMode,
      phase: item.phase,
      important: Boolean(item.important),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteCustomItemFromCloud(
  uid: string,
  itemId: string
): Promise<void> {
  if (!VALID_ID_REGEX.test(uid) || !VALID_ID_REGEX.test(itemId)) return;
  const path = `users/${uid}/customItems/${itemId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'customItems', itemId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

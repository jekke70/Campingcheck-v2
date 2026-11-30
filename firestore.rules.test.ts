/**
 * CampingCheck Firestore Security Rules Test Suite (Dirty Dozen Adversarial Payloads)
 * Designed for @firebase/rules-unit-testing against firestore.rules.
 */

export interface DirtyDozenCase {
  id: number;
  name: string;
  path: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  auth: { uid: string; email_verified: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_CASES: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Unauthenticated read on user state',
    path: 'users/alice_uid',
    operation: 'get',
    auth: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Unverified email write attempt',
    path: 'users/alice_uid',
    operation: 'create',
    auth: { uid: 'alice_uid', email_verified: false },
    payload: { ownerId: 'alice_uid', lang: 'sv' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Cross-user profile read',
    path: 'users/victim_uid',
    operation: 'get',
    auth: { uid: 'attacker_uid', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Blanket collection list scraping on /users',
    path: 'users',
    operation: 'list',
    auth: { uid: 'attacker_uid', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Identity spoofing via mismatched ownerId',
    path: 'users/alice_uid',
    operation: 'create',
    auth: { uid: 'alice_uid', email_verified: true },
    payload: { ownerId: 'bob_uid', lang: 'sv' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Shadow field injection (isAdmin)',
    path: 'users/alice_uid',
    operation: 'update',
    auth: { uid: 'alice_uid', email_verified: true },
    payload: { isAdmin: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Immutable createdAt tampering',
    path: 'users/alice_uid',
    operation: 'update',
    auth: { uid: 'alice_uid', email_verified: true },
    payload: { createdAt: '1999-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Client-forged updatedAt timestamp',
    path: 'users/alice_uid',
    operation: 'update',
    auth: { uid: 'alice_uid', email_verified: true },
    payload: { updatedAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'checkedIds array overflow (> 300 entries)',
    path: 'users/alice_uid',
    operation: 'update',
    auth: { uid: 'alice_uid', email_verified: true },
    payload: { checkedIds: Array.from({ length: 305 }, (_, i) => `item_${i}`) },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Path ID poisoning on custom item',
    path: 'users/alice_uid/customItems/bad$id!!',
    operation: 'create',
    auth: { uid: 'alice_uid', email_verified: true },
    payload: { ownerId: 'alice_uid', text: 'Poison' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Orphaned subcollection create without parent user doc',
    path: 'users/ghost_uid/customItems/item_1',
    operation: 'create',
    auth: { uid: 'ghost_uid', email_verified: true },
    payload: { ownerId: 'ghost_uid', text: 'Orphan' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Value poisoning with invalid season and negative high score',
    path: 'users/alice_uid',
    operation: 'update',
    auth: { uid: 'alice_uid', email_verified: true },
    payload: { season: 'autumn', slalomHighScore: -50 },
    expected: 'PERMISSION_DENIED',
  },
];

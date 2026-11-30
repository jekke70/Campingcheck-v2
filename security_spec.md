# CampingCheck Firestore Security Specification

## 1. Data Invariants
1. Every `/users/{userId}` document belongs exclusively to `request.auth.uid == userId`, with `ownerId == request.auth.uid` immutable after creation.
2. No PII (email, phone, address) is stored in `/users/{userId}` or its subcollections.
3. No `allow list` is permitted on `/users`; a signed-in user may only `get`, `create`, `update`, or `delete` their own `/users/{userId}` document.
4. Every `/users/{userId}/customItems/{itemId}` document requires its parent `/users/{userId}` document to exist and belong to `request.auth.uid` (Master Gate).
5. All writes require verified authentication (`request.auth != null && request.auth.token.email_verified == true`).
6. All strings, arrays, numbers, and document IDs are strictly type-checked, enum-checked, and size-bounded (`checkedIds.size() <= 300`, `text.size() <= 200`, `pinLabel.size() <= 160`, `slalomHighScore >= 0 && slalomHighScore <= 100000`).
7. `createdAt` and `updatedAt` are strictly validated against `request.time`; `createdAt` and `ownerId` are immutable on updates.

## 2. The Dirty Dozen Adversarial Payloads
1. **Unauthenticated read** on `/users/uid123` -> PERMISSION_DENIED.
2. **Unverified email write** (`email_verified: false`) on `/users/uid123` -> PERMISSION_DENIED.
3. **Cross-user get** (`auth.uid = 'attacker'` reading `/users/victim`) -> PERMISSION_DENIED.
4. **Collection list scraping** on `/users` -> PERMISSION_DENIED.
5. **Identity spoofing on create** (`/users/uid123` with `ownerId: 'otherUser'`) -> PERMISSION_DENIED.
6. **Shadow field injection** (`/users/uid123` adding `isAdmin: true`) -> PERMISSION_DENIED.
7. **Immutable field tampering** (updating `ownerId` or `createdAt` on `/users/uid123`) -> PERMISSION_DENIED.
8. **Client timestamp forgery** (`updatedAt` != `request.time`) -> PERMISSION_DENIED.
9. **Array DoW overflow** (`checkedIds` length > 300 or non-string first element) -> PERMISSION_DENIED.
10. **Path ID poisoning** (creating `/users/uid123/customItems/bad$id!!` or 200-char ID) -> PERMISSION_DENIED.
11. **Orphaned subcollection write** (creating `/users/uid123/customItems/item1` when parent `/users/uid123` does not exist) -> PERMISSION_DENIED.
12. **Value poisoning on custom item** (`text` > 200 chars, invalid `season: 'autumn'`, or negative `slalomHighScore: -5`) -> PERMISSION_DENIED.

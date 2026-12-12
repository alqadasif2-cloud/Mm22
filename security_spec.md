# Firestore Security Specification

## 1. Data Invariants
1. **Identity Isolation**: Every user's profile (`/users/{userId}`) and subcollections (`accounts`, `positions`, `pendingOrders`, `historyDeals`) are readable and writable ONLY by the authenticated verified Google owner (`request.auth.uid == userId && request.auth.token.email_verified == true`).
2. **Owner Field Integrity**: Every document must contain `ownerId == request.auth.uid`, and `ownerId` is immutable after creation.
3. **Path ID & Foreign Key Hardening**: Document IDs (`userId`, `accountId`, `positionId`, `orderId`, `dealId`) must match `^[a-zA-Z0-9_-]+$` and be at most 128 characters. Subcollection documents must match their path ID (`data.id == docId`), and `positions`/`pendingOrders`/`historyDeals` must reference a valid `accountId` format.
4. **Strict Key Allowlists & Type/Size Bounds**: Every `create` validates exact required and allowed keys (`hasAll` + `hasOnly`), string `.size()` bounds, numeric type checks, and enum checks (`real|demo`, `exness|metaquotes`, `buy|sell`, `deposit`, etc.). Every `update` validates `isValid[Entity](incoming())` + `affectedKeys().hasOnly(...)` + immutable fields (`createdAt`, `ownerId`, `id`).
5. **Temporal Integrity**: `createdAt` (or `syncedCreatedAt` for `pendingOrders`) and `updatedAt` must equal `request.time`.

## 2. The "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. Unauthenticated read/write to `/users/uid1/accounts/acc1`.
2. Reading or listing `/users/uid2/accounts` while authenticated as `uid1`.
3. Creating a `UserProfile` with `email_verified: false` in the auth token.
4. Creating a `TradingAccount` with a shadow field `{ isAdmin: true }`.
5. Creating a `TradingAccount` with `ownerId` set to another user's UID (`uid2`).
6. Creating a `TradingAccount` with a 2KB string in `name` (exceeds `maxLength: 120`).
7. Creating a `TradingAccount` with `id` containing `/` or `.` or > 128 chars.
8. Updating a `TradingAccount` while altering immutable `createdAt` or `ownerId`.
9. Updating a `TradingAccount` with `balance: "1000"` (wrong type: string instead of number).
10. Creating a `HistoryDeal` with `type: "admin_bonus"` (invalid enum).
11. Creating a `TradingPosition` without `updatedAt == request.time` (forged client timestamp).
12. Deleting a document in `/users/uid2/accounts/acc1` as `uid1`.

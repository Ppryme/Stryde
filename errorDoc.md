# Stryde Error Log

This document tracks issues, bugs, and errors encountered during development, along with their causes and solutions in concise bullet points.

---

## 1. Next.js Infinite Loading State

* **Issue:** 
  * App got stuck in an infinite loading state (loading spinner / `loading.jsx` never resolving) during navigation and server actions.
* **Root Causes:**
  * **Catching `redirect()`:** In Next.js App Router, `redirect()` intentionally throws an internal `NEXT_REDIRECT` error. Wrapping it in a broad `try...catch` catches this error, swallowing the redirect and freezing navigation in a pending state.
  * **Unresolved Server Component Promises:** Asynchronous calls (e.g. `supabase.auth.getUser()`) awaiting responses without fallback/timeout caused the Suspense boundary (`loading.jsx`) to hang indefinitely.
  * **Global Loading State Leak:** Global loading triggers (`showLoading()`) in state stores (Zustand) not reliably cleared by `hideLoading()` on failed transitions or early exits.
  * **Cookie Mismatch / Redirect Loops:** Mismatch between cookie identifiers (e.g. `stryde_landing_seen` vs `stryde_landingpage_seen`) leading to conflicting redirect conditions between `/`, `/sign-in`, and `/sign-up`.
* **Fix & Prevention:**
  * Never wrap Next.js `redirect()` in a `try...catch` block; if inside a `try`, rethrow the error if `error.digest?.startsWith("NEXT_REDIRECT")` or call `redirect()` outside the `try...catch`.
  * Ensure all server fetch/auth calls have appropriate error handling and timeouts.
  * Always invoke `hideLoading()` inside `finally` blocks or on route change listeners (`ResetGlobalLoading`).
  * Ensure consistent cookie naming and deterministic redirect logic across routes.

---

## 2. Silent Empty States on Supabase Query Errors

* **Issue:**
  * When a network drop, query timeout, or Supabase error/RLS violation occurred, server components silently rendered empty states (e.g., displaying "No goals set" or 0 habits), leading users to believe their data was lost or deleted.
* **Root Causes:**
  * Server components destructured `{ data }` while omitting `{ error }` from Supabase queries without error checking (e.g. `const { data: habits } = await supabase.from(...).select(...)`).
  * On error, `data` was `null`, causing code to fall back to `[]` and render empty states instead of triggering an error boundary.
* **Fix & Prevention:**
  * Always destructure `{ data, error }` from Supabase server queries.
  * Run independent queries in parallel using `Promise.all` and verify the `error` property on each result.
  * Throw explicit descriptive errors on failure so the Next.js `(app)/error.jsx` boundary catches them and displays a user-friendly error UI with a "Try again" action.

---

## 3. Global Loading Overlay on Navigation ("Syncing offline changes...")

* **Issue:**
  * Deleting a habit on the dashboard and then clicking the "+" icon to navigate to `/habits/new` triggered a blocking global loading overlay with "Syncing offline changes..." for over 800ms.
* **Root Causes:**
  * **Unfiltered `user_id` query:** `archiveHabitRemote` unconditionally chained `.eq("user_id", userId)` when `userId` was not provided, generating an invalid query (`user_id=eq.undefined`) that caused Supabase to reject the online delete.
  * **Fallback Queue Pollution:** Because the online call failed, `HabitRepository` enqueued an `ARCHIVE_HABIT` item into IndexedDB `db.queue` even while online.
  * **Hard Navigation:** The "+" button used `<a href="/habits/new">` instead of Next.js `<Link>`, causing a full page remount of `<AppShell>`.
  * **Blocking Sync in AppShell:** `AppShell` checked `db.queue.toArray()` on mount, saw the queued item, and called `showLoading("Syncing offline changes...")` with an artificial 800ms minimum delay, directly violating `ARCHITECTURE.md`'s rule against blocking the UI for background sync.
* **Fix & Prevention:**
  * In `habitRemoteData.js`, conditionally apply the `user_id` filter only when `userId` is defined (`if (userId) query = query.eq("user_id", userId)`).
  * In `AppShell.jsx`, run `syncQueue()` silently in the background without invoking `showLoading()` or artificial timeouts.
  * In `DashboardClient.jsx` and `checkInList.jsx`, replace `<a href="/habits/new">` with Next.js `<Link href="/habits/new">` for smooth client-side routing.

---

## 4. `currentHabits.filter is not a function` in DashboardClient / CheckInList

* **Issue:**
  * When loading `/dashboard` or `/checkin`, a runtime TypeError occurred: `currentHabits.filter is not a function`.
* **Root Causes:**
  * **Inconsistent Return Type in Remote Data:** `fetchActiveDailyHabits` in `src/data/remote/habitRemoteData.js` was modified to return `{ data, error }` instead of unwrapping and returning the raw array via `throwIfError`.
  * **Double Wrapping in Dashboard/Checkin Queries:** Callers like `dashboardRemoteData.js` and `checkin/page.jsx` chained `.then((data) => ({ data, error: null }))`, which treated the `{ data, error }` object as `data`, nesting it into `{ data: { data: [...], error: null }, error: null }`.
  * **Passing Object as Prop:** The extracted `habits` was an Object instead of an Array, which was passed into `initialHabits` on `DashboardClient`, breaking `.filter()`.
* **Fix & Prevention:**
  * In `habitRemoteData.js`, restored `fetchActiveDailyHabits` to return `throwIfError(result, "fetchActiveDailyHabits")`, returning the array directly on success and throwing on error, consistent with all other remote data accessors.
  * In `DashboardClient.jsx` and `checkInList.jsx`, added defensive `Array.isArray` fallbacks so components fail gracefully to `[]` instead of throwing if non-array data is ever provided.

---

## 5. Stale Closures and Snapshot Overwrite on Habit Undo / Edit

* **Issue:**
  * When editing or deleting a habit, undoing a deletion or saving an edit overwrote concurrent state changes (e.g., habits added or edited by the user while an undo toast was active).
  * Habit cards re-rendered unnecessarily whenever any habit changed in the global store.
* **Root Causes:**
  * **Global Array Snapshot in Undo:** `deleteHabit` captured `originalHabits = [...habits]` at delete time and called `setHabits(originalHabits)` on undo or rollback, discarding any new habits or edits made during the undo window.
  * **Stale Closure in Store Mutations:** `setHabits` in `useAppStore` only accepted raw arrays rather than functional updaters (`(prev) => next`), forcing `saveEdit` and `deleteHabit` to bind to the closed-over `habits` array from render time.
  * **Unnecessary Selector Subscription:** `useHabitEditor` subscribed to `useAppStore((state) => state.habits)`, re-evaluating every habit card's hook on unrelated habit state updates.
* **Fix & Prevention:**
  * Updated `useAppStore.setHabits` to support functional updater arguments (`updater(state.habits)`).
  * In `useHabitEditor.js`, removed the reactive `habits` subscription. Updated `saveEdit` to use `setHabits((prev) => prev.map(...))` and updated `deleteHabit` to perform granular single-item rollback/restoration via `restoreSingleHabit` splicing only the deleted item back into current state.

---

## 6. Habit Field Inconsistency Across Store, IndexedDB, and Remote Persistence

* **Issue:**
  * Habit reminder times and metadata were intermittently lost or mismatched between client creation, store updates, and Supabase sync (`reminder_time` vs `reminderTime`, `color_tag` vs `colorTag`, `user_id` vs `userId`, `created_at` vs `createdAt`).
* **Root Causes:**
  * **Inconsistent Boundaries:** Habits were created with camelCase properties (`reminderTime`) in the creation form, but Supabase returned snake_case (`reminder_time`).
  * **Missing Dual-mapping in Mapper & Queue:** `toLocalHabit` mapped remote `reminder_time` strictly to `reminderTime` without retaining `reminder_time`, while `toRemoteUpdates` and `HabitRepository.updateHabit` expected `reminderTime` in the payload, causing undefined field overwrites if camelCase or snake_case was mismatched.
* **Fix & Prevention:**
  * In `src/data/mappers/habitMapper.js`, bidirectional mappers (`toRemoteHabit`, `toLocalHabit`, `toRemoteUpdates`) now recognize and populate both `reminder_time` and `reminderTime` (along with `color_tag`/`colorTag`, `user_id`/`userId`, `created_at`/`createdAt`).
  * In `src/hooks/useHabit.js`, `createHabit` now populates the Zustand store with normalized shapes using functional updates.
  * In `src/repositories/habitRepository.js`, `UPDATE_HABIT` payloads include both keys, ensuring queue replay succeeds regardless of which property the consumer accesses.

---

## 7. Inconsistent Archiving State Transitions Between Store and Database

* **Issue:**
  * When a habit was "deleted" (archived), the Zustand store removed it from the array entirely, but IndexedDB and Supabase set `archived: true`. This meant:
    * The store and persistence layers used different representations of the same state transition.
    * Undo required re-splicing the habit object back into the array at its original index — fragile if concurrent mutations shifted indices.
    * If an archived habit re-entered the store (e.g. via sync reconciliation), it needed the `!h.archived` filter as a safety net. With removal-based archiving, that filter was redundant and untested on the archive path.
* **Root Cause:**
  * The delete flow used `setHabits(prev => prev.filter(h => h.id !== habitId))` (removal) while every UI consumer was built around `!h.archived` (flag-based filtering). Two parallel mechanisms for the same intent.
* **Fix & Prevention:**
  * Changed `deleteHabit` in `useHabitEditor.js` to set `archived: true` in-place via `setHabits(prev => prev.map(h => h.id === habitId ? { ...h, archived: true } : h))`.
  * On rollback or undo, flips `archived` back to `false` via the same `.map()` pattern — no index-tracking or object re-insertion needed.
  * The store, IndexedDB, and Supabase now all represent archiving identically: `archived: true`. All UI consumers already filter `!h.archived` and hide the habit immediately.

---

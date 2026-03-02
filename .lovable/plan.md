

# Plan: Fix Data Fetching and Authentication Session Issues

## Problem Identified
The app has a stale authentication session stored in the browser. The refresh token request to the backend is failing with `"Failed to fetch"`, which means:
1. The user appears "logged in" (session exists in localStorage) but the token is expired/invalid
2. All authenticated database queries fail because they send an invalid auth token
3. Pages like Admin, VoidSounds, etc. show no data because every query is rejected

## Root Cause
The `AuthContext` does not handle the case where `getSession()` succeeds but the session's token is expired and cannot be refreshed. It also doesn't handle `onAuthStateChange` `TOKEN_REFRESHED` failures. When the refresh fails, `user` stays set but all DB calls fail.

## Solution

### 1. Improve Session Handling in `AuthContext.tsx`
- In the `onAuthStateChange` listener, handle the `TOKEN_REFRESH_FAILED` event (or `SIGNED_OUT` triggered by failed refresh) by clearing user state and redirecting to login
- Add error handling to `getSession()` -- if it returns an error or null session, clear user state
- Add a `signOut` call when session refresh fails, so stale localStorage is cleaned up

### 2. Add Error Recovery in Auth Context
- When `onAuthStateChange` fires with `event === 'SIGNED_OUT'`, ensure user/session are cleared
- When `onAuthStateChange` fires with `event === 'TOKEN_REFRESHED'` and session is null, sign out
- Show a toast notification telling the user their session expired and they need to sign in again

### 3. Add Graceful Error Handling on Key Pages
- In `Admin.tsx` and other protected pages: if `useAuth()` returns no user after loading completes, redirect to `/auth` with a message
- Currently these pages may just show empty content when auth fails silently

## Files to Change
- **`src/contexts/AuthContext.tsx`**: Add robust session error/expiry handling, auto-signout on failed refresh
- **`src/pages/Admin.tsx`**: Ensure redirect to auth when user is null (verify existing logic)

## Technical Details

In `AuthContext.tsx`, the key change is:
```typescript
supabase.auth.onAuthStateChange((event, session) => {
  if (event === 'TOKEN_REFRESHED' && !session) {
    // Token refresh failed
    supabase.auth.signOut();
    return;
  }
  if (event === 'SIGNED_OUT') {
    setSession(null);
    setUser(null);
  }
  setSession(session);
  setUser(session?.user ?? null);
  setLoading(false);
});
```

And wrapping `getSession()` with proper error handling:
```typescript
const { data: { session }, error } = await supabase.auth.getSession();
if (error) {
  console.error('Session error:', error);
  await supabase.auth.signOut();
}
```


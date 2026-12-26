export const TOKEN_KEY = 'token';
export const LEFT_AT_KEY = 'prepnex_left_at';
export const LEGACY_LAST_ACTIVE_KEY = 'lastActiveTime';
export const AWAY_TIMEOUT_MS = 5 * 60 * 1000; // 5 minutes

export function isStandalonePWA() {
  if (typeof window === 'undefined') return false;
  return Boolean(
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    window.navigator.standalone === true
  );
}

export function getAuthToken() {
  if (typeof window === 'undefined') return null;
  try {
    return isStandalonePWA()
      ? window.localStorage.getItem(TOKEN_KEY)
      : window.sessionStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setAuthToken(token) {
  if (typeof window === 'undefined' || !token) return;
  try {
    if (isStandalonePWA()) {
      window.localStorage.setItem(TOKEN_KEY, token);
      window.sessionStorage.removeItem(TOKEN_KEY);
    } else {
      window.sessionStorage.setItem(TOKEN_KEY, token);
      // Clear any leftover browser localStorage auth keys so new tabs start logged out
      window.localStorage.removeItem(TOKEN_KEY);
      window.localStorage.removeItem(LEGACY_LAST_ACTIVE_KEY);
    }
    window.sessionStorage.removeItem(LEFT_AT_KEY);
  } catch {
    // ignore storage errors
  }
}

export function clearAuthToken() {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(TOKEN_KEY);
    window.localStorage.removeItem(LEGACY_LAST_ACTIVE_KEY);
    window.sessionStorage.removeItem(TOKEN_KEY);
    window.sessionStorage.removeItem(LEFT_AT_KEY);
  } catch {
    // ignore storage errors
  }
}

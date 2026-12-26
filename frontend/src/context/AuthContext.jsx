import React, { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext(null);

const LAST_ACTIVE_KEY = 'lastActiveTime';
const BROWSER_IDLE_TIMEOUT_MS = 5 * 60 * 1000; // 5 minutes

const isStandalonePWA = () => {
  if (typeof window === 'undefined') return false;
  return Boolean(
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    window.navigator.standalone === true
  );
};

const touchLastActive = () => {
  try {
    localStorage.setItem(LAST_ACTIVE_KEY, String(Date.now()));
  } catch {
    // ignore storage errors
  }
};

const isBrowserSessionExpired = () => {
  if (isStandalonePWA()) return false;
  try {
    const raw = localStorage.getItem(LAST_ACTIVE_KEY);
    if (!raw) return false;
    const last = Number(raw);
    if (!Number.isFinite(last)) return false;
    return Date.now() - last > BROWSER_IDLE_TIMEOUT_MS;
  } catch {
    return false;
  }
};

const safeJson = async (res) => {
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error(`Server returned non-JSON response (${res.status})`);
  }
  const data = await res.json();
  if (!res.ok || !data.success) throw new Error(data.message || 'Request failed');
  return data;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = '/api';

  const fetchFullProfile = async (token) => {
    try {
      const res = await fetch(`${API_URL}/auth/profile`, {
        headers: { 'Authorization': `Bearer ${token}` },
        credentials: 'include'
      });
      if (res.status === 401) {
        // Token is invalid/expired - clear it
        localStorage.removeItem('token');
        return null;
      }
      const data = await safeJson(res);
      return data.user;
    } catch {
      return null;
    }
  };

  useEffect(() => {
    const checkLoggedIn = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setLoading(false);
        return;
      }

      // In regular web browsers, expire session after 5 minutes away/inactive
      if (isBrowserSessionExpired()) {
        localStorage.removeItem('token');
        localStorage.removeItem(LAST_ACTIVE_KEY);
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        const fullUser = await fetchFullProfile(token);
        if (fullUser) {
          setUser(fullUser);
          touchLastActive();
        }
        // If fullUser is null but token exists, don't remove token immediately
        // (could be a temporary network error). Keep the user as null for now.
        // The token will be removed by fetchFullProfile if it's a 401.
      } catch (err) {
        console.error('Error fetching user profile:', err);
        // Do not remove token on temporary network errors
      } finally {
        setLoading(false);
      }
    };

    checkLoggedIn();
  }, []);

  // Track activity and enforce 5-minute idle timeout in regular browsers ONLY
  useEffect(() => {
    if (!user || isStandalonePWA()) return;

    let lastWrite = 0;
    const handleActivity = () => {
      const now = Date.now();
      if (now - lastWrite > 10000) { // throttle writes to every 10s
        lastWrite = now;
        touchLastActive();
      }
    };

    const expireIfNeeded = () => {
      if (isBrowserSessionExpired()) {
        localStorage.removeItem('token');
        localStorage.removeItem(LAST_ACTIVE_KEY);
        setUser(null);
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        touchLastActive();
      } else if (document.visibilityState === 'visible') {
        expireIfNeeded();
      }
    };

    const handleBlur = () => touchLastActive();

    const events = ['pointerdown', 'keydown', 'scroll', 'touchstart'];
    events.forEach(ev => window.addEventListener(ev, handleActivity, { passive: true }));
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleBlur);
    window.addEventListener('focus', expireIfNeeded);
    window.addEventListener('beforeunload', handleBlur);

    const intervalId = setInterval(expireIfNeeded, 30000);

    return () => {
      events.forEach(ev => window.removeEventListener(ev, handleActivity));
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('focus', expireIfNeeded);
      window.removeEventListener('beforeunload', handleBlur);
      clearInterval(intervalId);
    };
  }, [user]);

  const login = async (email, password) => {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({ email, password })
      });

      const data = await safeJson(res);

      localStorage.setItem('token', data.token);
      touchLastActive();
      const fullUser = await fetchFullProfile(data.token);
      setUser(fullUser || data.user);
      setLoading(false);
      return fullUser || data.user;
    } catch (err) {
      setError(err.message || 'Network error');
      setLoading(false);
      throw err;
    }
  };

  const register = async (userData) => {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(userData)
      });

      const data = await safeJson(res);

      localStorage.setItem('token', data.token);
      touchLastActive();
      const fullUser = await fetchFullProfile(data.token);
      setUser(fullUser || data.user);
      setLoading(false);
      return fullUser || data.user;
    } catch (err) {
      setError(err.message || 'Network error');
      setLoading(false);
      throw err;
    }
  };

  const updateProfile = async (profileData) => {
    setError(null);
    const token = localStorage.getItem('token');
    if (!token) throw new Error('Not authenticated');

    try {
      const res = await fetch(`${API_URL}/auth/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        credentials: 'include',
        body: JSON.stringify(profileData)
      });

      const data = await safeJson(res);

      const fullUser = await fetchFullProfile(token);
      setUser(fullUser || data.user);
      return data.user;
    } catch (err) {
      setError(err.message || 'Network error');
      throw err;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem(LAST_ACTIVE_KEY);
    setUser(null);
  };

  const loginWithGoogle = async (credentialResponse) => {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/auth/google`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({ credential: credentialResponse.credential })
      });

      const data = await safeJson(res);

      localStorage.setItem('token', data.token);
      touchLastActive();
      const fullUser = await fetchFullProfile(data.token);
      setUser(fullUser || data.user);
      setLoading(false);
      return fullUser || data.user;
    } catch (err) {
      setError(err.message || 'Google sign-in failed');
      setLoading(false);
      throw err;
    }
  };

  const value = {
    user,
    loading,
    error,
    login,
    register,
    loginWithGoogle,
    logout,
    updateProfile,
    apiUrl: API_URL
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

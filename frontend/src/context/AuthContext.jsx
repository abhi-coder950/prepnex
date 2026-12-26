import React, { createContext, useState, useEffect, useContext } from 'react';
import {
  isStandalonePWA,
  getAuthToken,
  setAuthToken,
  clearAuthToken,
  LEFT_AT_KEY,
  AWAY_TIMEOUT_MS
} from '../utils/authStorage';

const AuthContext = createContext(null);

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
        headers: { Authorization: `Bearer ${token}` },
        credentials: 'include'
      });
      if (res.status === 401) {
        clearAuthToken();
        return null;
      }
      const data = await safeJson(res);
      return data.user;
    } catch {
      return null;
    }
  };

  // Initial session check
  useEffect(() => {
    const checkLoggedIn = async () => {
      // In regular browser tabs, clear any leftover localStorage auth keys from older builds
      if (!isStandalonePWA()) {
        try {
          window.localStorage.removeItem('token');
          window.localStorage.removeItem('lastActiveTime');
        } catch {
          // ignore
        }
      }

      const token = getAuthToken();
      if (!token) {
        setLoading(false);
        return;
      }

      // Check 5-minute away timeout if returning inside the same browser tab
      if (!isStandalonePWA()) {
        try {
          const leftAt = window.sessionStorage.getItem(LEFT_AT_KEY);
          if (leftAt && Date.now() - Number(leftAt) >= AWAY_TIMEOUT_MS) {
            clearAuthToken();
            setUser(null);
            setLoading(false);
            return;
          }
          window.sessionStorage.removeItem(LEFT_AT_KEY);
        } catch {
          // ignore
        }
      }

      try {
        const fullUser = await fetchFullProfile(token);
        if (fullUser) {
          setUser(fullUser);
        }
      } catch (err) {
        console.error('Error fetching user profile:', err);
      } finally {
        setLoading(false);
      }
    };

    checkLoggedIn();
  }, []);

  // Exact 5-minute away timeout in regular web browsers ONLY (installed PWA stays persistent)
  useEffect(() => {
    if (!user || isStandalonePWA()) return;

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        try {
          window.sessionStorage.setItem(LEFT_AT_KEY, String(Date.now()));
        } catch {
          // ignore
        }
      } else if (document.visibilityState === 'visible') {
        try {
          const leftAt = window.sessionStorage.getItem(LEFT_AT_KEY);
          if (leftAt) {
            const elapsed = Date.now() - Number(leftAt);
            if (elapsed >= AWAY_TIMEOUT_MS) {
              clearAuthToken();
              setUser(null);
              if (window.location.pathname !== '/login') {
                window.location.assign('/login');
              }
              return;
            }
            window.sessionStorage.removeItem(LEFT_AT_KEY);
          }
        } catch {
          // ignore
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [user]);

  const login = async (email, password) => {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password })
      });

      const data = await safeJson(res);
      setAuthToken(data.token);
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
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(userData)
      });

      const data = await safeJson(res);
      setAuthToken(data.token);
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
    const token = getAuthToken();
    if (!token) throw new Error('Not authenticated');

    try {
      const res = await fetch(`${API_URL}/auth/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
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
    clearAuthToken();
    setUser(null);
  };

  const loginWithGoogle = async (credentialResponse) => {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/auth/google`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ credential: credentialResponse.credential })
      });

      const data = await safeJson(res);
      setAuthToken(data.token);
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

import React, { createContext, useState, useEffect, useContext } from 'react';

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

      try {
        const fullUser = await fetchFullProfile(token);
        if (fullUser) {
          setUser(fullUser);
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

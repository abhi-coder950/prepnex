import { getAuthToken, clearAuthToken } from '../utils/authStorage';
const API_BASE = '/api';

const getToken = () => getAuthToken();

const authHeaders = () => {
  const token = getToken();
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  };
};

const handleResponse = async (res) => {
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    if (res.status === 401) {
      clearAuthToken();
      throw new Error('Session expired. Please log in again.');
    }
    throw new Error(`Server returned error (${res.status})`);
  }
  const data = await res.json();
  if (!res.ok || !data.success) {
    if (res.status === 401) {
      clearAuthToken();
    }
    throw new Error(data.message || 'Request failed');
  }
  return data;
};

export const api = {
  // Auth & Profile
  auth: {
    login: (email, password) =>
      fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      }).then(handleResponse),

    register: (userData) =>
      fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      }).then(handleResponse),

    googleLogin: (credential) =>
      fetch(`${API_BASE}/auth/google`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ credential })
      }).then(handleResponse),

    getProfile: () =>
      fetch(`${API_BASE}/auth/profile`, {
        headers: authHeaders()
      }).then(handleResponse),

    updateProfile: (profileData) =>
      fetch(`${API_BASE}/auth/profile`, {
        method: 'PUT',
        headers: authHeaders(),
        body: JSON.stringify(profileData)
      }).then(handleResponse),

    uploadPhoto: (file) => {
      const fd = new FormData();
      fd.append('photo', file);
      const token = getToken();
      return fetch(`${API_BASE}/auth/profile/photo`, {
        method: 'POST',
        headers: token ? { 'Authorization': `Bearer ${token}` } : {},
        body: fd
      }).then(handleResponse);
    },

    removePhoto: () =>
      fetch(`${API_BASE}/auth/profile/photo`, {
        method: 'DELETE',
        headers: authHeaders()
      }).then(handleResponse),

    uploadResume: (file) => {
      const fd = new FormData();
      fd.append('resume', file);
      const token = getToken();
      return fetch(`${API_BASE}/auth/resume`, {
        method: 'POST',
        headers: token ? { 'Authorization': `Bearer ${token}` } : {},
        body: fd
      }).then(handleResponse);
    },

    removeResume: () =>
      fetch(`${API_BASE}/auth/resume`, {
        method: 'DELETE',
        headers: authHeaders()
      }).then(handleResponse)
  },

  // Aptitude
  aptitude: {
    getQuestions: (category, limit = 10) =>
      fetch(`${API_BASE}/aptitude/questions?category=${encodeURIComponent(category || '')}&limit=${limit}`, {
        headers: authHeaders()
      }).then(handleResponse),

    submit: (payload) =>
      fetch(`${API_BASE}/aptitude/submit`, {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify(payload)
      }).then(handleResponse),

    getHistory: () =>
      fetch(`${API_BASE}/aptitude/history`, {
        headers: authHeaders()
      }).then(handleResponse)
  },

  // Coding
  coding: {
    getQuestions: () =>
      fetch(`${API_BASE}/coding/questions`, {
        headers: authHeaders()
      }).then(handleResponse),

    getQuestion: (id) =>
      fetch(`${API_BASE}/coding/questions/${id}`, {
        headers: authHeaders()
      }).then(handleResponse),

    runCode: (questionId, code, language, customInput) =>
      fetch(`${API_BASE}/coding/run`, {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({ questionId, code, language, customInput })
      }).then(handleResponse),

    submitCode: (questionId, code, language) =>
      fetch(`${API_BASE}/coding/submit`, {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({ questionId, code, language })
      }).then(handleResponse),

    getHistory: () =>
      fetch(`${API_BASE}/coding/history`, {
        headers: authHeaders()
      }).then(handleResponse)
  },

  // Interview
  interview: {
    getQuestions: (type, category) => {
      const params = new URLSearchParams();
      if (type) params.append('type', type);
      if (category) params.append('category', category);
      return fetch(`${API_BASE}/interview/questions?${params.toString()}`, {
        headers: authHeaders()
      }).then(handleResponse);
    }
  },

  // Resume
  resume: {
    analyze: (file) => {
      const fd = new FormData();
      fd.append('resume', file);
      const token = getToken();
      return fetch(`${API_BASE}/resume/analyze`, {
        method: 'POST',
        headers: token ? { 'Authorization': `Bearer ${token}` } : {},
        body: fd
      }).then(handleResponse);
    },

    getHistory: () =>
      fetch(`${API_BASE}/resume/history`, {
        headers: authHeaders()
      }).then(handleResponse)
  },

  // AI Assistant Endpoints
  ai: {
    generateInterviewQuestions: (category, role) =>
      fetch(`${API_BASE}/ai/interview/generate`, {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({ category, role })
      }).then(handleResponse),

    evaluateInterviewAnswer: (question, answer, category) =>
      fetch(`${API_BASE}/ai/interview/evaluate`, {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({ question, answer, category })
      }).then(handleResponse),

    getCodingHint: (title, description, code, errorLog) =>
      fetch(`${API_BASE}/ai/coding/hint`, {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({ title, description, code, errorLog })
      }).then(handleResponse),

    explainAptitude: (question, options, studentAnswer, correctAnswer) =>
      fetch(`${API_BASE}/ai/aptitude/explain`, {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({ question, options, studentAnswer, correctAnswer })
      }).then(handleResponse)
  }
};

export default api;

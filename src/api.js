const RAW_API_URL = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');

export const TOKEN_STORAGE_KEY = 'dlp_senior_token_v1';
export const USER_STORAGE_KEY = 'dlp_senior_user_v1';
export const isApiConfigured = Boolean(RAW_API_URL);

export function getStoredToken() {
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

export function getStoredUser() {
  try {
    const raw = window.localStorage.getItem(USER_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveAuthSession(token, user) {
  try {
    if (token) window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
    if (user) window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearAuthSession() {
  try {
    window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    window.localStorage.removeItem(USER_STORAGE_KEY);
  } catch {
    // Ignore
  }
}

async function apiRequest(path, { method = 'GET', body, token } = {}) {
  if (!RAW_API_URL) {
    const err = new Error('Backend API URL is not configured');
    err.code = 'NO_API';
    throw err;
  }

  const authToken = token !== undefined ? token : getStoredToken();
  const headers = { 'Content-Type': 'application/json' };
  if (authToken) {
    headers.Authorization = `Bearer ${authToken}`;
  }

  const res = await fetch(`${RAW_API_URL}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  if (!res.ok) {
    const err = new Error((data && data.error) || `Request failed (${res.status})`);
    err.status = res.status;
    err.data = data;
    throw err;
  }

  return data;
}

export function registerUser(payload) {
  return apiRequest('/api/auth/register', { method: 'POST', body: payload, token: '' });
}

export function loginUser(payload) {
  return apiRequest('/api/auth/login', { method: 'POST', body: payload, token: '' });
}

export function fetchMe() {
  return apiRequest('/api/auth/me');
}

export function fetchProgress() {
  return apiRequest('/api/progress');
}

export function putProgress(progress) {
  return apiRequest('/api/progress', { method: 'PUT', body: progress });
}

export function postLessonRead(lessonId) {
  return apiRequest(`/api/progress/lesson/${encodeURIComponent(lessonId)}`, { method: 'POST' });
}

export function postSimulatorDone(taskId) {
  return apiRequest(`/api/progress/simulator/${encodeURIComponent(taskId)}`, { method: 'POST' });
}

export function postQuizScore(lessonId, score, total) {
  return apiRequest(`/api/progress/quiz/${encodeURIComponent(lessonId)}`, {
    method: 'POST',
    body: { score, total },
  });
}

export function submitFeedback(rating, comment) {
  return apiRequest('/api/feedback', { method: 'POST', body: { rating, comment } });
}

export function linkSeniorByCode(inviteCode) {
  return apiRequest('/api/caregiver/link', {
    method: 'POST',
    body: { invite_code: inviteCode },
  });
}

export function fetchCaregiverSeniors() {
  return apiRequest('/api/caregiver/seniors');
}

export function fetchCaregiverSeniorProgress(seniorId) {
  return apiRequest(`/api/caregiver/seniors/${seniorId}/progress`);
}

export function fetchAdminLessons() {
  return apiRequest('/api/admin/lessons');
}

export function createAdminLesson(payload) {
  return apiRequest('/api/admin/lessons', { method: 'POST', body: payload });
}

export function updateAdminLesson(lessonId, payload) {
  return apiRequest(`/api/admin/lessons/${encodeURIComponent(lessonId)}`, {
    method: 'PUT',
    body: payload,
  });
}

export function deleteAdminLesson(lessonId) {
  return apiRequest(`/api/admin/lessons/${encodeURIComponent(lessonId)}`, {
    method: 'DELETE',
  });
}

export function fetchAdminUsers() {
  return apiRequest('/api/admin/users');
}

export function fetchAdminFeedback() {
  return apiRequest('/api/admin/feedback');
}

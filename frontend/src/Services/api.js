const BASE_URL = import.meta.env.VITE_API_URL || '';

// No authHeaders needed anymore — cookie is sent automatically by browser
// The only thing every request needs is: credentials: 'include'

async function parseResponse(res, fallbackMessage) {
  const contentType = res.headers.get('content-type') || '';
  const data = contentType.includes('application/json')
    ? await res.json()
    : { detail: await res.text() };

  if (!res.ok) throw new Error(data.detail || fallbackMessage);
  return data;
}

// ── AUTH ──────────────────────────────────────────

export async function registerUser(email, password) {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ email, password }),
  });
  return parseResponse(res, 'Registration failed');
}

export async function loginUser(email, password) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ email, password }),
  });
  return parseResponse(res, 'Login failed');
}

export async function getCurrentUser() {
  const res = await fetch(`${BASE_URL}/auth/me`, {
    credentials: 'include',
  });
  return parseResponse(res, 'Not authenticated');
}

export async function logoutUser() {
  const res = await fetch(`${BASE_URL}/auth/logout`, {
    method: 'POST',
    credentials: 'include',
  });
  return parseResponse(res, 'Logout failed');
}

// ── TYPING SESSION ────────────────────────────────

export async function submitTypingSession(events) {
  const res = await fetch(`${BASE_URL}/session/predict`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ events }),
  });
  return parseResponse(res, 'Prediction failed');
}

// ── HISTORY ───────────────────────────────────────

export async function getSessionHistory() {
  const res = await fetch(`${BASE_URL}/session/history`, {  // ← fixed: was /sessions/history
    credentials: 'include',
  });
  return parseResponse(res, 'Failed to fetch history');
}

export async function getSessionDetail(sessionId) {
  const res = await fetch(`${BASE_URL}/sessions/${sessionId}`, {
    credentials: 'include',
  });
  return parseResponse(res, 'Failed to fetch session');
}

// ── FEEDBACK ──────────────────────────────────────

export async function submitFeedback(payload) {
  const res = await fetch(`${BASE_URL}/feedback`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  return parseResponse(res, 'Feedback submission failed');
}

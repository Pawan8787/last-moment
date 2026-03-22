/**
 * NeuroLearn AI — API Service Layer
 * Centralized HTTP client for all backend communication
 */

const API_BASE = 'http://localhost:5000/api';

// ─── Helper: Get auth token ───
function getToken() {
  return localStorage.getItem('neurolearn_token');
}

// ─── Helper: Authenticated fetch ───
async function apiFetch(endpoint, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

// ═══════════════════════════════════════════
// AUTH
// ═══════════════════════════════════════════

export async function signup(name, email, password) {
  const data = await apiFetch('/auth/signup', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  });
  localStorage.setItem('neurolearn_token', data.token);
  return data;
}

export async function login(email, password) {
  const data = await apiFetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  localStorage.setItem('neurolearn_token', data.token);
  return data;
}

export async function getMe() {
  return apiFetch('/auth/me');
}

export function logout() {
  localStorage.removeItem('neurolearn_token');
}

export function isLoggedIn() {
  return !!getToken();
}

// ═══════════════════════════════════════════
// DASHBOARD
// ═══════════════════════════════════════════

export async function getDashboard() {
  return apiFetch('/dashboard');
}

export async function getAnalytics() {
  return apiFetch('/dashboard/analytics');
}

// ═══════════════════════════════════════════
// LECTURES
// ═══════════════════════════════════════════

export async function getLectures() {
  return apiFetch('/lectures');
}

export async function getLecture(id) {
  return apiFetch(`/lecture/${id}`);
}

export async function uploadLecture(formData) {
  const token = getToken();
  const res = await fetch(`${API_BASE}/lecture/upload`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData, // FormData for file upload
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}

// ═══════════════════════════════════════════
// PRACTICE
// ═══════════════════════════════════════════

export async function getQuestions(topic, count = 5) {
  const params = new URLSearchParams({ count });
  if (topic) params.set('topic', topic);
  return apiFetch(`/practice/questions?${params}`);
}

export async function submitAnswer(questionId, selectedAnswer, timeTaken) {
  return apiFetch('/practice/submit', {
    method: 'POST',
    body: JSON.stringify({ questionId, selectedAnswer, timeTaken }),
  });
}

export async function getWeakTopics() {
  return apiFetch('/practice/weakness');
}

// ═══════════════════════════════════════════
// AI CHAT
// ═══════════════════════════════════════════

export async function sendChatMessage(message, chatId, model, context) {
  return apiFetch('/chat', {
    method: 'POST',
    body: JSON.stringify({ message, chatId, model, context }),
  });
}

export async function getChatHistory() {
  return apiFetch('/chat/history');
}

export async function getChat(chatId) {
  return apiFetch(`/chat/${chatId}`);
}

// ═══════════════════════════════════════════
// RAG
// ═══════════════════════════════════════════

export async function uploadPDF(file) {
  const formData = new FormData();
  formData.append('pdf', file);
  const token = getToken();
  const res = await fetch(`${API_BASE}/upload/pdf`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}

export async function ragQuery(query, sourceId) {
  return apiFetch('/rag/query', {
    method: 'POST',
    body: JSON.stringify({ query, sourceId }),
  });
}

// ═══════════════════════════════════════════
// HEALTH
// ═══════════════════════════════════════════

export async function healthCheck() {
  const res = await fetch(`${API_BASE}/health`);
  return res.json();
}

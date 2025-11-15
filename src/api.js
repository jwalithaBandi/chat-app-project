// frontend/src/api.js
const API_BASE = '/api'; // proxied by CRA proxy to backend

export async function fetchSessions() {
  const r = await fetch(`${API_BASE}/sessions`);
  return r.json();
}

export async function newChat() {
  const r = await fetch(`${API_BASE}/new-chat`);
  return r.json();
}

export async function fetchSessionHistory(id) {
  const r = await fetch(`${API_BASE}/session/${id}`);
  return r.json();
}

export async function postChat(sessionId, question) {
  const r = await fetch(`${API_BASE}/chat/${sessionId}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question })
  });
  return r.json();
}

export async function postFeedback(sessionId, answerId, type) {
  const r = await fetch(`${API_BASE}/feedback/${sessionId}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ answerId, type })
  });
  return r.json();
}
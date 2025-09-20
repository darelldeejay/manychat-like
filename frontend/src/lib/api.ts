const BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export async function apiStatus() {
  const r = await fetch(`${BASE}/status`);
  if (!r.ok) throw new Error(`Status ${r.status}`);
  return r.json();
}

export async function apiLogin(username: string, password: string) {
  const r = await fetch(`${BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  if (!r.ok) throw new Error(`Login ${r.status}`);
  return r.json();
}

export type Rule = {
  id: number; name: string;
  triggerType: 'keyword'|'comment_to_dm'|'mention';
  triggerValue: string;
  actions: any[]; enabled: boolean; priority: number;
  createdAt: string; updatedAt: string;
};

export async function listRules(): Promise<Rule[]> {
  const r = await fetch(`${BASE}/rules`);
  const j = await r.json();
  if (!j.ok) throw new Error('rules list failed');
  return j.data;
}

export async function createRule(payload: Partial<Rule>): Promise<Rule> {
  const r = await fetch(`${BASE}/rules`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const j = await r.json();
  if (!j.ok) throw new Error('rule create failed');
  return j.data;
}

export async function updateRule(id: number, payload: Partial<Rule>): Promise<Rule> {
  const r = await fetch(`${BASE}/rules/${id}`, {
    method: 'PUT', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const j = await r.json();
  if (!j.ok) throw new Error('rule update failed');
  return j.data;
}

export async function deleteRule(id: number): Promise<void> {
  const r = await fetch(`${BASE}/rules/${id}`, { method: 'DELETE' });
  const j = await r.json();
  if (!j.ok) throw new Error('rule delete failed');
}

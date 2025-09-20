const API = import.meta.env.VITE_API_URL || ''

export type RuleAction =
  | { type: 'reply_template'; template?: string; templateId?: number }

export type Rule = {
  id: number
  name: string
  triggerType: 'keyword' | 'comment_to_dm' | 'mention'
  triggerValue: string
  actions: RuleAction[]
  enabled: boolean
  priority: number
  createdAt: string
  updatedAt: string
}

export async function listRules(): Promise<Rule[]> {
  const r = await fetch(`${API}/rules`)
  const j = await r.json()
  return j.data ?? []
}

export async function createRule(body: Omit<Rule,'id'|'createdAt'|'updatedAt'>) {
  const r = await fetch(`${API}/rules`, {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify(body),
  })
  const j = await r.json()
  return j.data as Rule
}

export async function updateRule(id: number, patch: Partial<Omit<Rule,'id'>>) {
  const r = await fetch(`${API}/rules/${id}`, {
    method: 'PUT',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify(patch),
  })
  const j = await r.json()
  return j.data as Rule
}

export async function deleteRule(id: number) {
  await fetch(`${API}/rules/${id}`, { method: 'DELETE' })
}

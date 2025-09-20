import { useEffect, useState } from 'react';
import { Rule, listRules, createRule, updateRule, deleteRule } from '../../lib/api';

export default function Rules() {
  const [rules, setRules] = useState<Rule[]>([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<Partial<Rule>>({
    name: '',
    triggerType: 'keyword',
    triggerValue: '',
    actions: [{ type: 'reply_template', template: 'Hola {{nombre}}' }],
    enabled: true,
    priority: 100,
  });

  async function refresh() {
    setLoading(true);
    try {
      const r = await listRules();
      setRules(r);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { refresh(); }, []);

  async function onCreate(e: React.FormEvent) {
    e.preventDefault();
    await createRule(form);
    setForm({
      name: '',
      triggerType: 'keyword',
      triggerValue: '',
      actions: [{ type: 'reply_template', template: 'Hola {{nombre}}' }],
      enabled: true,
      priority: 100,
    });
    await refresh();
  }

  async function onToggle(rule: Rule) {
    await updateRule(rule.id, { enabled: !rule.enabled });
    await refresh();
  }

  async function onDelete(rule: Rule) {
    if (!confirm(`Eliminar regla "${rule.name}"?`)) return;
    await deleteRule(rule.id);
    await refresh();
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <section className="p-4 rounded-lg border border-black/10 dark:border-white/10">
        <h2 className="text-lg font-semibold mb-3">Crear regla</h2>
        <form className="space-y-3" onSubmit={onCreate}>
          <div>
            <label className="text-sm">Nombre</label>
            <input className="w-full px-3 py-2 rounded border border-black/10 dark:border-white/10 bg-transparent"
              value={form.name || ''} onChange={e => setForm(f => ({...f, name: e.target.value}))} required />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm">Trigger</label>
              <select className="w-full px-3 py-2 rounded border border-black/10 dark:border-white/10 bg-transparent"
                value={form.triggerType as any}
                onChange={e => setForm(f => ({...f, triggerType: e.target.value as any}))}>
                <option value="keyword">keyword</option>
                <option value="comment_to_dm">comment_to_dm</option>
                <option value="mention">mention</option>
              </select>
            </div>
            <div>
              <label className="text-sm">Valor</label>
              <input className="w-full px-3 py-2 rounded border border-black/10 dark:border-white/10 bg-transparent"
                value={form.triggerValue || ''} onChange={e => setForm(f => ({...f, triggerValue: e.target.value}))} required />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm">Prioridad</label>
              <input type="number" className="w-full px-3 py-2 rounded border border-black/10 dark:border-white/10 bg-transparent"
                value={form.priority ?? 100} onChange={e => setForm(f => ({...f, priority: Number(e.target.value)}))} />
            </div>
            <div className="flex items-end gap-2">
              <input id="enabled" type="checkbox" checked={!!form.enabled}
                onChange={e => setForm(f => ({...f, enabled: e.target.checked}))} />
              <label htmlFor="enabled" className="text-sm">Habilitada</label>
            </div>
          </div>
          <button className="px-3 py-2 rounded border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/10">
            Crear
          </button>
        </form>
      </section>

      <section className="p-4 rounded-lg border border-black/10 dark:border-white/10">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">Reglas</h2>
          <button onClick={refresh}
            className="px-3 py-2 rounded border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/10"
            disabled={loading}>{loading ? '...' : 'Recargar'}</button>
        </div>
        <div className="space-y-2">
          {rules.map(r => (
            <div key={r.id} className="p-3 rounded border border-black/10 dark:border-white/10">
              <div className="flex items-center justify-between">
                <div className="font-medium">{r.name}</div>
                <div className="text-xs opacity-70">prio {r.priority}</div>
              </div>
              <div className="text-sm opacity-80">if <b>{r.triggerType}</b> == “{r.triggerValue}” → {r.actions?.[0]?.type ?? '—'}</div>
              <div className="mt-2 flex gap-2">
                <button onClick={() => onToggle(r)}
                  className="px-2 py-1 text-sm rounded border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/10">
                  {r.enabled ? 'Desactivar' : 'Activar'}
                </button>
                <button onClick={() => onDelete(r)}
                  className="px-2 py-1 text-sm rounded border border-red-500/40 text-red-600 dark:text-red-300 hover:bg-red-500/10">
                  Eliminar
                </button>
              </div>
            </div>
          ))}
          {rules.length === 0 && <div className="text-sm opacity-70">Sin reglas</div>}
        </div>
      </section>
    </div>
  );
}

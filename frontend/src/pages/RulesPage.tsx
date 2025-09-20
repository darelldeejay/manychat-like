import { useEffect, useMemo, useState } from 'react'
import { listRules, createRule, updateRule, deleteRule, type Rule } from '../api/rules'
import { listTemplates, type Template } from '../api/templates'

type TriggerType = Rule['triggerType']

export default function RulesPage(){
  const [items,setItems] = useState<Rule[]>([])
  const [templates,setTemplates] = useState<Template[]>([])
  const [loading,setLoading] = useState(true)

  // form state
  const [editing,setEditing] = useState<Rule|null>(null)
  const [name,setName] = useState('')
  const [triggerType,setTriggerType] = useState<TriggerType>('keyword')
  const [triggerValue,setTriggerValue] = useState('')
  const [enabled,setEnabled] = useState(true)
  const [priority,setPriority] = useState(100)
  const [useTemplate,setUseTemplate] = useState(true)
  const [templateId,setTemplateId] = useState<number|undefined>(undefined)
  const [freeText,setFreeText] = useState('')

  const templateMap = useMemo(()=> new Map(templates.map(t=>[t.id,t])), [templates])

  async function refresh(){
    setLoading(true)
    const [rs, ts] = await Promise.all([listRules(), listTemplates()])
    setItems(rs); setTemplates(ts); setLoading(false)
  }
  useEffect(()=>{ refresh() },[])

  function startCreate(){
    setEditing(null)
    setName(''); setTriggerType('keyword'); setTriggerValue('')
    setEnabled(true); setPriority(100); setUseTemplate(true)
    setTemplateId(templates[0]?.id); setFreeText('')
  }
  function startEdit(r:Rule){
    setEditing(r)
    setName(r.name); setTriggerType(r.triggerType); setTriggerValue(r.triggerValue)
    setEnabled(r.enabled); setPriority(r.priority)
    const act = r.actions[0]
    if (act?.type === 'reply_template' && act.templateId){
      setUseTemplate(true); setTemplateId(act.templateId); setFreeText('')
    } else {
      setUseTemplate(true); setTemplateId(undefined) // fallback
    }
  }

  async function onSubmit(e:React.FormEvent){
    e.preventDefault()
    const actions = useTemplate
      ? [{ type:'reply_template', templateId }]
      : [{ type:'reply_template', template: freeText }]

    const payload = { name, triggerType, triggerValue, enabled, priority, actions } as Omit<Rule,'id'|'createdAt'|'updatedAt'>

    if(editing){ await updateRule(editing.id, payload) } else { await createRule(payload) }
    await refresh()
    startCreate()
  }

  async function onDelete(id:number){
    if(confirm('¿Eliminar regla?')){ await deleteRule(id); await refresh() }
  }

  useEffect(()=>{ if(templates.length && templateId===undefined) setTemplateId(templates[0].id) },[templates, templateId])

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Reglas</h1>

      {/* Formulario */}
      <form onSubmit={onSubmit} className="card p-4 space-y-3">
        <div className="grid sm:grid-cols-2 gap-3">
          <label className="block">
            <div className="text-sm text-slate-300 mb-1">Nombre</div>
            <input className="w-full bg-slate-950/60 border border-slate-800 rounded-lg px-3 py-2"
              value={name} onChange={e=>setName(e.target.value)} required />
          </label>

          <label className="block">
            <div className="text-sm text-slate-300 mb-1">Prioridad</div>
            <input type="number" className="w-full bg-slate-950/60 border border-slate-800 rounded-lg px-3 py-2"
              value={priority} onChange={e=>setPriority(parseInt(e.target.value||'0',10))} />
          </label>

          <label className="block">
            <div className="text-sm text-slate-300 mb-1">Tipo de disparador</div>
            <select className="w-full bg-slate-950/60 border border-slate-800 rounded-lg px-3 py-2"
              value={triggerType} onChange={e=>setTriggerType(e.target.value as TriggerType)}>
              <option value="keyword">Palabra clave</option>
              <option value="comment_to_dm">Comentario → DM</option>
              <option value="mention">@Mención</option>
            </select>
          </label>

          <label className="block">
            <div className="text-sm text-slate-300 mb-1">Valor del disparador</div>
            <input className="w-full bg-slate-950/60 border border-slate-800 rounded-lg px-3 py-2"
              value={triggerValue} onChange={e=>setTriggerValue(e.target.value)} required />
          </label>
        </div>

        <div className="flex items-center gap-3">
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" checked={enabled} onChange={e=>setEnabled(e.target.checked)} />
            <span>Habilitada</span>
          </label>
        </div>

        <div className="border-t border-slate-800 pt-3">
          <div className="text-sm text-slate-300 mb-2">Acción</div>
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <label className="inline-flex items-center gap-2">
              <input type="radio" name="act" checked={useTemplate} onChange={()=>setUseTemplate(true)} />
              <span>Responder con plantilla</span>
            </label>
            <label className="inline-flex items-center gap-2">
              <input type="radio" name="act" checked={!useTemplate} onChange={()=>setUseTemplate(false)} />
              <span>Texto directo</span>
            </label>
          </div>

          {useTemplate ? (
            <div className="max-w-sm">
              <select className="w-full bg-slate-950/60 border border-slate-800 rounded-lg px-3 py-2"
                value={templateId ?? ''} onChange={e=>setTemplateId(parseInt(e.target.value,10))}>
                {templates.map(t=> <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
              {templateId && (
                <p className="text-sm text-slate-400 mt-2">
                  {templateMap.get(templateId)?.content}
                </p>
              )}
            </div>
          ) : (
            <textarea className="w-full bg-slate-950/60 border border-slate-800 rounded-lg px-3 py-2" rows={4}
              value={freeText} onChange={e=>setFreeText(e.target.value)} placeholder="Escribe el mensaje..." />
          )}
        </div>

        <div className="flex gap-2">
          <button className="btn">{editing ? 'Guardar cambios' : 'Crear regla'}</button>
          <button className="btn-alt" type="button" onClick={startCreate}>Limpiar</button>
        </div>
      </form>

      {/* Lista */}
      <section className="card">
        <div className="p-3 border-b border-slate-800 flex items-center justify-between">
          <div className="font-semibold">Lista de reglas</div>
          <button className="btn-alt" onClick={startCreate}>Nueva</button>
        </div>
        <ul className="divide-y divide-slate-800">
          {loading && <li className="p-3 text-slate-400">Cargando…</li>}
          {!loading && items.length===0 && <li className="p-3 text-slate-400">Sin reglas todavía.</li>}
          {items.map(r=>(
            <li key={r.id} className="p-3 flex items-start justify-between gap-3">
              <div>
                <div className="font-medium">{r.name} <span className="text-xs text-slate-400">#{r.id}</span></div>
                <div className="text-sm text-slate-400">
                  {r.triggerType} = <span className="code">{r.triggerValue}</span> · prio {r.priority} · {r.enabled?'ON':'OFF'}
                </div>
                {r.actions?.[0]?.type==='reply_template' && (
                  <div className="text-sm text-slate-400 mt-1">
                    Usa plantilla: {r.actions[0].templateId ?? '(texto directo)'}
                  </div>
                )}
              </div>
              <div className="flex gap-2">
                <button className="btn-alt" onClick={()=>startEdit(r)}>Editar</button>
                <button className="btn-alt text-red-400 border-red-800" onClick={()=>onDelete(r.id)}>Eliminar</button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

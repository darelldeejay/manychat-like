import { useEffect, useState } from 'react'
import { listTemplates, createTemplate, updateTemplate, deleteTemplate, type Template } from '../api/templates'

export default function TemplatesPage(){
  const [items,setItems]=useState<Template[]>([])
  const [name,setName]=useState(''); const [content,setContent]=useState('')
  const [editing,setEditing]=useState<Template|null>(null)

  async function refresh(){ setItems(await listTemplates()) }
  useEffect(()=>{ refresh() },[])

  async function onSave(e:React.FormEvent){
    e.preventDefault()
    if(editing){ await updateTemplate(editing.id,{name,content}); setEditing(null) }
    else { await createTemplate({name,content}) }
    setName(''); setContent(''); await refresh()
  }

  return (
    <div>
      <h1 className="text-2xl" style={{marginBottom:8}}>Plantillas</h1>

      <form onSubmit={onSave} style={{display:'grid',gap:8,marginBottom:16}}>
        <input placeholder="Nombre" value={name} onChange={e=>setName(e.target.value)} required />
        <textarea placeholder="Contenido" value={content} onChange={e=>setContent(e.target.value)} required rows={5} />
        <div style={{display:'flex',gap:8}}>
          <button style={{padding:'8px 12px',background:'#2563eb',color:'#fff',border:'none',borderRadius:8}}>
            {editing?'Guardar cambios':'Crear'}
          </button>
          {editing && <button type="button" onClick={()=>{setEditing(null);setName('');setContent('')}}>Cancelar</button>}
        </div>
      </form>nano 

      <div style={{border:'1px solid #eee',borderRadius:8}}>
        {items.length===0 && <div style={{padding:12,color:'#666'}}>No hay plantillas.</div>}
        {items.map(t=>(
          <div key={t.id} style={{display:'flex',justifyContent:'space-between',gap:12,padding:12,borderTop:'1px solid #eee'}}>
            <div>
              <div style={{fontWeight:600}}>{t.name}</div>
              <div style={{color:'#555'}}>{t.content}</div>
            </div>
            <div style={{display:'flex',gap:8}}>
              <button onClick={()=>{setEditing(t);setName(t.name);setContent(t.content)}}>Editar</button>
              <button style={{color:'#dc2626'}} onClick={async()=>{ if(confirm('¿Eliminar?')){ await deleteTemplate(t.id); await refresh() }}}>Eliminar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


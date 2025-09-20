const API = import.meta.env.VITE_API_URL || ''
export type Template = { id:number; name:string; content:string; createdAt:string; updatedAt:string }
export async function listTemplates(): Promise<Template[]> { const r=await fetch(`${API}/templates`); const j=await r.json(); return j.data??[] }
export async function createTemplate(p:{name:string; content:string}): Promise<Template> {
  const r=await fetch(`${API}/templates`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(p)})
  return (await r.json()).data
}
export async function updateTemplate(id:number,p:Partial<{name:string;content:string}>): Promise<Template>{
  const r=await fetch(`${API}/templates/${id}`,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(p)})
  return (await r.json()).data
}
export async function deleteTemplate(id:number): Promise<void> { await fetch(`${API}/templates/${id}`,{method:'DELETE'}) }

import { useEffect, useState } from 'react'

const API = import.meta.env.VITE_API_URL || ''

export default function StatusPage() {
  const [status, setStatus] = useState<any>(null)
  const [resp, setResp] = useState<string>('')

  useEffect(() => {
    (async () => {
      try {
        const r = await fetch(`${API}/status`)
        setStatus(await r.json())
      } catch (e) {
        setStatus({ ok:false, error: String(e) })
      }
    })()
  }, [])

  async function testLogin() {
    try {
      const r = await fetch(`${API}/auth/login`, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ username: 'admin', password: '1234' })
      })
      const j = await r.json().catch(()=> ({}))
      setResp(`HTTP ${r.status} ${r.statusText}\n` + JSON.stringify(j,null,2))
    } catch (e) {
      setResp(String(e))
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <section className="card p-4 lg:col-span-2">
        <h2 className="text-lg font-semibold mb-3">Estado backend</h2>
        <pre className="code overflow-auto max-h-[60vh] p-3 bg-slate-950/60 rounded-lg">
{JSON.stringify(status, null, 2)}
        </pre>
      </section>

      <aside className="card p-4">
        <h2 className="text-lg font-semibold mb-3">Prueba de login (stub)</h2>
        <p className="text-sm text-slate-400 mb-3">Usa el endpoint <span className="code">/auth/login</span> con credenciales de prueba <b>admin/1234</b>.</p>
        <button className="btn" onClick={testLogin}>Probar login</button>
        {resp && <pre className="code mt-3 p-3 bg-slate-950/60 rounded-lg whitespace-pre-wrap">{resp}</pre>}
      </aside>

      <footer className="lg:col-span-3 card p-3 text-sm text-slate-400">
        Ruta no encontrada: <span className="code">/templates</span>
      </footer>
    </div>
  )
}

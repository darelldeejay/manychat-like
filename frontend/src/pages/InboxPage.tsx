import { useState } from 'react'

type Folder = 'primary' | 'general' | 'requests'
type Thread = { id:string; user:string; last:string; unread:boolean }

const MOCK: Record<Folder, Thread[]> = {
  primary: [
    { id:'t1', user:'Cliente VIP', last:'Necesito renovar...', unread:true },
    { id:'t2', user:'María', last:'Gracias! 😊', unread:false },
  ],
  general: [
    { id:'t3', user:'Nuevo lead', last:'Hola, vi tu post', unread:true },
  ],
  requests: [
    { id:'t4', user:'Solicitud #1', last:'¿Precio?', unread:false },
  ],
}

export default function InboxPage() {
  const [tab, setTab] = useState<Folder>('primary')

  const tabs: {key:Folder; label:string}[] = [
    { key:'primary',  label:'Principal' },
    { key:'general',  label:'General' },
    { key:'requests', label:'Solicitudes' },
  ]

  const threads = MOCK[tab]

  return (
    <div className="space-y-4">
      <div className="card p-2 inline-flex gap-2">
        {tabs.map(t => (
          <button key={t.key}
            onClick={()=>setTab(t.key)}
            className={`px-3 py-1 rounded-lg ${tab===t.key ? 'bg-blue-600 text-white' : 'bg-transparent hover:bg-slate-800'}`}>
            {t.label} <span className="ml-1 text-xs text-slate-400">({MOCK[t.key].length})</span>
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <section className="card p-3">
          <h3 className="font-semibold mb-2">Conversaciones</h3>
          <ul className="divide-y divide-slate-800">
            {threads.map(th => (
              <li key={th.id} className="py-2 flex items-start justify-between">
                <div>
                  <div className="font-medium">{th.user}</div>
                  <div className="text-sm text-slate-400">{th.last}</div>
                </div>
                {th.unread && <span className="text-xs bg-blue-600/30 text-blue-200 px-2 py-0.5 rounded">NUEVO</span>}
              </li>
            ))}
            {threads.length===0 && <li className="py-2 text-slate-500">Sin hilos.</li>}
          </ul>
        </section>

        <section className="card p-3">
          <h3 className="font-semibold mb-2">Detalle</h3>
          <div className="text-slate-400 text-sm">Selecciona un hilo para ver mensajes… (conectaremos aquí tu API de IG).</div>
        </section>
      </div>
    </div>
  )
}

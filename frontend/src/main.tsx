import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter, Routes, Route, NavLink } from 'react-router-dom'
import './index.css'
import StatusPage from './pages/StatusPage'
import RulesPage from './pages/RulesPage'
import TemplatesPage from './pages/TemplatesPage'
import InboxPage from './pages/InboxPage'

function App(){
  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-800">
        <div className="container mx-auto flex items-center justify-between py-3">
          <div className="font-semibold">ManyChat-like · Demo</div>
          <nav className="flex gap-3">
            <NavLink to="/status" className={({isActive})=>`px-3 py-1 rounded ${isActive?'bg-slate-800':''}`}>Estado</NavLink>
            <NavLink to="/inbox" className={({isActive})=>`px-3 py-1 rounded ${isActive?'bg-slate-800':''}`}>Grupos IG</NavLink>
            <NavLink to="/rules" className={({isActive})=>`px-3 py-1 rounded ${isActive?'bg-slate-800':''}`}>Reglas</NavLink>
            <NavLink to="/templates" className={({isActive})=>`px-3 py-1 rounded ${isActive?'bg-slate-800':''}`}>Plantillas</NavLink>
          </nav>
        </div>
      </header>

      <main className="container mx-auto p-4">
        <Routes>
          <Route path="/" element={<StatusPage/>} />
          <Route path="/status" element={<StatusPage/>} />
          <Route path="/inbox" element={<InboxPage/>} />
          <Route path="/rules" element={<RulesPage/>} />
          <Route path="/templates" element={<TemplatesPage/>} />
          <Route path="*" element={<div className="card p-3">Ruta no encontrada</div>} />
        </Routes>
      </main>
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>,
)

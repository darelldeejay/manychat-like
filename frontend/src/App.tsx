import { useEffect, useState } from 'react'
import Layout from './components/Layout'
import { apiLogin, apiStatus } from './lib/api'
import Inbox from './features/inbox/Inbox'
import Rules from './features/rules/Rules'

function useHashRoute() {
  const [hash, setHash] = useState<string>(location.hash || '#/');
  useEffect(() => {
    const onHash = () => setHash(location.hash || '#/');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return hash.replace(/^#/, '') || '/';
}

export default function App() {
  const route = useHashRoute();
  const [status, setStatus] = useState<any>(null)
  const [err, setErr] = useState<string | null>(null)
  const [loginMsg, setLoginMsg] = useState<string>('')

  useEffect(() => {
    apiStatus().then(setStatus).catch(e => setErr(String(e)))
  }, [])

  async function handleLogin() {
    try {
      const res = await apiLogin('admin', '1234')
      setLoginMsg(`Login OK como ${res.user.username} (rol ${res.user.role})`)
    } catch (e: any) {
      setLoginMsg(`Login fallo: ${String(e?.message || e)}`)
    }
  }

  return (
    <Layout>
      {/* Tarjetas de estado arriba siempre */}
      <div className="grid gap-6 md:grid-cols-2 mb-6">
        <section className="p-4 rounded-lg border border-black/10 dark:border-white/10">
          <h2 className="text-lg font-semibold mb-2">Estado backend</h2>
          {!status && !err && <div>Cargando...</div>}
          {err && <div className="text-red-500">Error: {err}</div>}
          {status && (
            <pre className="text-sm overflow-auto p-3 bg-black/5 dark:bg-white/10 rounded">
{JSON.stringify(status, null, 2)}
            </pre>
          )}
        </section>

        <section className="p-4 rounded-lg border border-black/10 dark:border-white/10">
          <h2 className="text-lg font-semibold mb-2">Prueba de login (stub)</h2>
          <p className="mb-3 text-sm opacity-80">
            Usa el endpoint <code>/auth/login</code> con credenciales de prueba <b>admin/1234</b>.
          </p>
          <button
            onClick={handleLogin}
            className="px-3 py-2 rounded border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/10"
          >
            Probar login
          </button>
          {loginMsg && <p className="mt-3 text-sm">{loginMsg}</p>}
        </section>
      </div>

      {/* Router por hash */}
      {route === '/' && <Inbox />}
      {route === '/rules' && <Rules />}

      {!(route === '/' || route === '/rules') && (
        <div className="p-4 rounded-lg border border-black/10 dark:border-white/10">
          Ruta no encontrada: <code>{route}</code>
        </div>
      )}
    </Layout>
  )
}

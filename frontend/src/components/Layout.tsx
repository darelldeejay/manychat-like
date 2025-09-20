import { useEffect, useState } from 'react';

type Props = { children: React.ReactNode }

export default function Layout({ children }: Props) {
  const [dark, setDark] = useState<boolean>(document.documentElement.classList.contains('dark'));

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-60 bg-white/70 dark:bg-black/30 border-r border-black/10 dark:border-white/10 backdrop-blur">
        <div className="p-4 font-semibold">MCL Panel</div>
        <nav className="px-2 space-y-1">
          <a className="block px-3 py-2 rounded hover:bg-black/5 dark:hover:bg-white/10" href="#/">Inbox</a>
          <a className="block px-3 py-2 rounded hover:bg-black/5 dark:hover:bg-white/10" href="#/rules">Reglas</a>
          <a className="block px-3 py-2 rounded hover:bg-black/5 dark:hover:bg-white/10" href="#">Plantillas</a>
          <a className="block px-3 py-2 rounded hover:bg-black/5 dark:hover:bg-white/10" href="#">Métricas</a>
          <a className="block px-3 py-2 rounded hover:bg-black/5 dark:hover:bg-white/10" href="#">Ajustes</a>
        </nav>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col">
        <header className="h-14 border-b border-black/10 dark:border-white/10 flex items-center justify-between px-4">
          <div className="font-medium">ManyChat-like • Demo</div>
          <div className="flex items-center gap-2">
            <button
              className="px-3 py-1 rounded border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/10"
              onClick={() => setDark(d => !d)}
            >
              {dark ? '☀️ Claro' : '🌙 Oscuro'}
            </button>
          </div>
        </header>
        <main className="p-4">{children}</main>
      </div>
    </div>
  );
}

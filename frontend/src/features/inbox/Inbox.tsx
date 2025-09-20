import { useState } from 'react';

type Conv = {
  id: string;
  username: string;
  last: string;
  col: 'principal'|'general'|'solicitudes';
};

const initial: Conv[] = [
  { id: 'c1', username: 'cliente_vip', last: 'Gracias!', col: 'principal' },
  { id: 'c2', username: 'juan23', last: 'Hola', col: 'general' },
  { id: 'c3', username: 'no_seguidor', last: '---', col: 'solicitudes' },
  { id: 'c4', username: 'seguidor_ok', last: 'Nos vemos', col: 'principal' },
];

const columns: Array<{key: Conv['col']; title: string}> = [
  { key: 'principal', title: 'Principal' },
  { key: 'general', title: 'General' },
  { key: 'solicitudes', title: 'Solicitudes' },
];

export default function Inbox() {
  const [convs, setConvs] = useState<Conv[]>(initial);
  const [dragId, setDragId] = useState<string | null>(null);

  const onDragStart = (id: string) => (e: React.DragEvent) => {
    setDragId(id);
    e.dataTransfer.setData('text/plain', id);
  };

  const onDrop = (col: Conv['col']) => (e: React.DragEvent) => {
    e.preventDefault();
    const id = dragId ?? e.dataTransfer.getData('text/plain');
    if (!id) return;
    setConvs(list => list.map(c => c.id === id ? { ...c, col } : c));
    setDragId(null);
  };

  const onDragOver = (e: React.DragEvent) => e.preventDefault();

  return (
    <div className="grid md:grid-cols-3 gap-4">
      {columns.map(col => {
        const items = convs.filter(c => c.col === col.key);
        return (
          <section
            key={col.key}
            className="border border-black/10 dark:border-white/10 rounded-lg p-3 min-h-[300px]"
            onDragOver={onDragOver}
            onDrop={onDrop(col.key)}
          >
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-semibold">{col.title}</h2>
              <span className="text-xs opacity-70">{items.length}</span>
            </div>
            <div className="space-y-2">
              {items.map(item => (
                <div
                  key={item.id}
                  draggable
                  onDragStart={onDragStart(item.id)}
                  className="p-3 rounded border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/10 cursor-move"
                  title="Arrastra a otra columna"
                >
                  <div className="font-medium">@{item.username}</div>
                  <div className="text-sm opacity-80">Último: {item.last}</div>
                </div>
              ))}
              {items.length === 0 && (
                <div className="text-sm opacity-70">Sin conversaciones</div>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}

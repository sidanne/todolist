import React, { useEffect, useMemo, useState } from 'react';
import todoService from '../services/todoService';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const PRIORITIES = [
  { value: 'Low',    label: '🟢 Low' },
  { value: 'Medium', label: '🟡 Medium' },
  { value: 'High',   label: '🔴 High' },
];

const todayISO   = () => new Date().toISOString().slice(0, 10);
const isOverdue  = (d) => !!d && new Date(d) < new Date(todayISO());
const rankPrio   = (p) => ({ Low: 1, Medium: 2, High: 3 }[p || 'Medium']);

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [theme, setTheme]   = useState(() => localStorage.getItem('theme') || 'light');

  const [sortField, setSortField] = useState('created');
  const [sortDir, setSortDir]     = useState('desc');

  const [text, setText]           = useState('');
  const [priority, setPriority]   = useState('Medium');
  const [dueDate, setDueDate]     = useState('');

  const [editingId, setEditingId]     = useState(null);
  const [editText, setEditText]       = useState('');
  const [editPriority, setEditPriority] = useState('Medium');
  const [editDueDate, setEditDueDate] = useState('');

  const load = async () => {
    try {
      const data = await todoService.getAllTodos();
      setTodos(data);
    } catch {
      toast.error('Erreur de chargement des tâches');
    }
  };
  useEffect(() => { load(); }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleAdd = async () => {
    if (!text.trim()) return toast.warning('Le texte est vide');
    try {
      const created = await todoService.createTodo(text.trim(), priority, dueDate || null);
      if ((!created.priority && priority) || (!created.dueDate && dueDate)) {
        try {
          const updated = await todoService.updateTodo(created.id, {
            text: created.text,
            completed: created.completed,
            priority,
            dueDate: dueDate || null,
          });
          setTodos((prev) => [updated, ...prev]);
        } catch {
          setTodos((prev) => [created, ...prev]);
        }
      } else {
        setTodos((prev) => [created, ...prev]);
      }
      setText(''); setPriority('Medium'); setDueDate('');
      toast.success('Tâche ajoutée');
    } catch {
      toast.error("Impossible d'ajouter la tâche");
    }
  };

  const handleToggle = async (id) => {
    try {
      const updated = await todoService.toggleTodo(id);
      setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
    } catch {
      toast.error('Erreur lors du changement de statut');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer cette tâche ?')) return;
    try {
      await todoService.deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
      toast.info('Tâche supprimée');
    } catch {
      toast.error('Suppression impossible');
    }
  };

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
    setEditPriority(todo.priority || 'Medium');
    setEditDueDate(todo.dueDate || '');
  };

  const saveEdit = async (id) => {
    if (!editText.trim()) return toast.warning('Texte vide');
    try {
      const current = todos.find((t) => t.id === id);
      const updated = await todoService.updateTodo(id, {
        text: editText.trim(),
        completed: current?.completed ?? false,
        priority: editPriority,
        dueDate: editDueDate || null,
      });
      setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
      setEditingId(null);
      toast.success('Tâche modifiée');
    } catch {
      toast.error('Échec de la modification');
    }
  };

  const clearCompleted = async () => {
    if (!window.confirm('Effacer toutes les tâches terminées ?')) return;
    try {
      await todoService.deleteCompleted();
      setTodos((prev) => prev.filter((t) => !t.completed));
      toast.info('Tâches terminées supprimées');
    } catch {
      toast.error('Impossible de nettoyer');
    }
  };

  const filtered = useMemo(() => {
    const textMatch = (t) => (t.text || '').toLowerCase().includes(search.toLowerCase());
    const statusMatch = (t) => (
      filter === 'all' ||
      (filter === 'active' && !t.completed) ||
      (filter === 'completed' && t.completed)
    );
    return todos.filter((t) => textMatch(t) && statusMatch(t));
  }, [todos, filter, search]);

  const sorted = useMemo(() => {
    const arr = [...filtered];
    arr.sort((a, b) => {
      let va, vb;
      if (sortField === 'priority') {
        va = rankPrio(a.priority); vb = rankPrio(b.priority);
      } else if (sortField === 'dueDate') {
        va = a.dueDate || ''; vb = b.dueDate || '';
      } else if (sortField === 'status') {
        va = a.completed ? 1 : 0; vb = b.completed ? 1 : 0;
      } else {
        va = a.id; vb = b.id;
      }
      if (va < vb) return sortDir === 'asc' ? -1 : 1;
      if (va > vb) return sortDir === 'asc' ?  1 : -1;
      return 0;
    });
    return arr;
  }, [filtered, sortField, sortDir]);

  const total = todos.length;
  const done  = todos.filter((t) => t.completed).length;
  const active = total - done;
  const pct    = total ? Math.round((done / total) * 100) : 0;

  return (
    <>
      <ToastContainer position="top-center" autoClose={2200} />

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => setTheme(theme==='dark' ? 'light' : 'dark')}
          className="px-3 py-2 rounded-xl bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300 dark:focus:ring-gray-700 transition"
          title="Basculer clair/sombre"
        >
          {theme === 'dark' ? '☀️ Clair' : '🌙 Sombre'}
        </button>
      </div>

      {/* Stats */}
      <div className="stats">
        <div className="stat"><div className="label">Total</div><div className="k">{total}</div></div>
        <div className="stat"><div className="label">Actives</div><div className="k">{active}</div></div>
        <div className="stat"><div className="label">Terminées</div><div className="k">{done} ({pct}%)</div></div>
      </div>

      {/* Ajout */}
      <div className="actions">
        <input
          className="input"
          placeholder="Ajouter une tâche…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        />
        <select className="select" value={priority} onChange={(e) => setPriority(e.target.value)}>
          {PRIORITIES.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
        </select>
        <input
          type="date"
          className="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          min={todayISO()}
        />
        <button className="btn btn-primary" onClick={handleAdd}>Ajouter</button>
      </div>

      {/* Recherche */}
      <input
        className="input search"
        placeholder="🔎 Rechercher…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Filtres */}
      <div className="filters">
        <button className={`btn ${filter==='all'?'btn-primary':'btn-secondary'}`} onClick={()=>setFilter('all')}>Tous</button>
        <button className={`btn ${filter==='active'?'btn-primary':'btn-secondary'}`} onClick={()=>setFilter('active')}>Actifs</button>
        <button className={`btn ${filter==='completed'?'btn-primary':'btn-secondary'}`} onClick={()=>setFilter('completed')}>Terminés</button>
        <button className="btn btn-danger" onClick={clearCompleted}>Effacer terminés</button>
      </div>

      {/* Tri */}
      <div className="sortbar">
        <span className="chip">Trier par</span>
        <select className="select" value={sortField} onChange={(e)=>setSortField(e.target.value)}>
          <option value="created">Création</option>
          <option value="priority">Priorité</option>
          <option value="dueDate">Échéance</option>
          <option value="status">Statut</option>
        </select>
        <button className="btn btn-secondary" onClick={()=>setSortDir(sortDir==='asc' ? 'desc' : 'asc')}>
          {sortDir === 'asc' ? '⬆️ Asc' : '⬇️ Desc'}
        </button>
      </div>

      {/* Liste */}
      <ul style={{ padding: 0, listStyle: 'none' }}>
        {sorted.map((t) => {
          const overdue = isOverdue(t.dueDate) && !t.completed;
          const priClass =
            (t.priority || 'Medium').toLowerCase() === 'high'   ? 'pri-high'   :
            (t.priority || 'Medium').toLowerCase() === 'medium' ? 'pri-medium' : 'pri-low';

          return (
            <li key={t.id} className={`item ${t.completed ? 'done' : ''} ${overdue ? 'overdue' : ''}`}>
              <input
                type="checkbox"
                checked={!!t.completed}
                onChange={() => handleToggle(t.id)}
                style={{ marginTop: 6 }}
              />

              <div style={{ flex: 1 }}>
                {editingId === t.id ? (
                  <>
                    <input
                      className="input"
                      style={{ width: '100%', marginBottom: 8 }}
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      autoFocus
                    />
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <select
                        className="select"
                        value={editPriority}
                        onChange={(e) => setEditPriority(e.target.value)}
                      >
                        {PRIORITIES.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
                      </select>
                      <input
                        type="date"
                        className="date"
                        value={editDueDate || ''}
                        onChange={(e) => setEditDueDate(e.target.value)}
                      />
                      <button className="btn btn-primary" onClick={() => saveEdit(t.id)}>Enregistrer</button>
                      <button className="btn btn-secondary" onClick={() => setEditingId(null)}>Annuler</button>
                    </div>
                  </>
                ) : (
                  <>
                    <div
                      className={`item-title ${t.completed ? 'done' : ''}`}
                      onDoubleClick={() => startEdit(t)}
                      title="Double-clic pour modifier"
                    >
                      {t.text}
                    </div>
                    <div className="badges">
                      <span className={`badge ${priClass}`}>Priorité : <b>{t.priority || 'Medium'}</b></span>
                      <span className="badge">Échéance : <b>{t.dueDate || '—'}</b></span>
                      {overdue && <span className="badge red">En retard</span>}
                    </div>
                  </>
                )}
              </div>

              <div className="item-actions">
                {editingId !== t.id && (
                  <button className="btn btn-ghost" onClick={() => startEdit(t)}>Modifier</button>
                )}
                <button className="btn btn-danger" onClick={() => handleDelete(t.id)}>Supprimer</button>
              </div>
            </li>
          );
        })}
      </ul>

      <p className="text-center" style={{ opacity: 0.8, marginTop: 16 }}>
        {active} tâche(s) active(s)
      </p>
    </>
  );
}

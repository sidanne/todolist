import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/todos';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

const todoService = {
  // Tous les todos
  getAllTodos: async () => {
    const { data } = await api.get('');
    return data;
  },

  // Créer un todo (le backend actuel peut ignorer priority/dueDate si non géré côté POST)
  createTodo: async (text, priority, dueDate) => {
    const payload = { text };
    if (priority) payload.priority = priority;
    if (dueDate) payload.dueDate = dueDate; // format YYYY-MM-DD
    const { data } = await api.post('', payload);
    return data;
  },

  // Mettre à jour (texte, completed, priority, dueDate)
  updateTodo: async (id, { text, completed, priority, dueDate }) => {
    const { data } = await api.put(`/${id}`, { text, completed, priority, dueDate });
    return data;
  },

  // Toggle completed
  toggleTodo: async (id) => {
    const { data } = await api.patch(`/${id}/toggle`);
    return data;
  },

  // Supprimer
  deleteTodo: async (id) => {
    await api.delete(`/${id}`);
  },

  // Supprimer tous les complétés
  deleteCompleted: async () => {
    await api.delete('/completed');
  },

  // Compter actifs
  getActiveCount: async () => {
    const { data } = await api.get('/count/active');
    return data.activeCount;
  },
};

export default todoService;

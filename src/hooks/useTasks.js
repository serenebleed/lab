import { useEffect, useState } from 'react';

const API = 'https://jsonplaceholder.typicode.com/todos';
const STORAGE_KEY = 'tasks';

function getSavedTasks() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export function useTasks() {
  const saved = getSavedTasks();
  const [tasks, setTasks] = useState(saved ?? []);
  const [loading, setLoading] = useState(!saved);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (saved) return;
    let cancelled = false;

    async function fetchTasks() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${API}?_limit=8`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        if (!cancelled) {
          setTasks(json.map((item) => ({ id: item.id, title: item.title, done: item.completed })));
        }
      } catch (e) {
        if (!cancelled) setError(e.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchTasks();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (loading) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks, loading]);

  async function addTask(title) {
    const res = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, completed: false }),
    });
    if (!res.ok) throw new Error('Ошибка добавления');
    const created = await res.json();

    setTasks((prev) => {
      const hasSameId = prev.some((t) => t.id === created.id);
      const id = hasSameId ? crypto.randomUUID() : created.id;
      return [...prev, { id, title, done: false }];
    });
  }

  async function toggleTask(id) {
    const prevTasks = tasks;
    const current = tasks.find((t) => t.id === id);
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

    try {
      if (typeof id === 'number') {
        const res = await fetch(`${API}/${id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ completed: !current.done }),
        });
        if (!res.ok) throw new Error();
      }
    } catch {
      setTasks(prevTasks);
      setError('Не удалось обновить');
    }
  }

  async function deleteTask(id) {
    const prevTasks = tasks;
    setTasks((prev) => prev.filter((t) => t.id !== id));

    try {
      if (typeof id === 'number') {
        const res = await fetch(`${API}/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error();
      }
    } catch {
      setTasks(prevTasks);
      setError('Не удалось удалить');
    }
  }

  return { tasks, loading, error, setError, addTask, toggleTask, deleteTask };
}
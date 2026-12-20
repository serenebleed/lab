import { useState } from 'react';
import { useTasks } from '../hooks/useTasks.js';
import TaskList from '../components/TaskList.jsx';

const TABS = [
  { id: 'all', label: 'Все' },
  { id: 'active', label: 'Активные' },
  { id: 'done', label: 'Выполненные' },
];

function TodoPage() {
  const { tasks, loading, error, setError, addTask, toggleTask, deleteTask } = useTasks();
  const [filter, setFilter] = useState('all');
  const [title, setTitle] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    setSaving(true);
    try {
      await addTask(trimmed);
      setTitle('');
    } catch (err) {
      setError(err.message);
    }
    setSaving(false);
  }

  return (
    <>
      <h1>To-Do List</h1>

      <form onSubmit={handleSubmit} className="row">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Новая задача"
        />
        <button disabled={saving}>{saving ? 'Добавление...' : 'Добавить'}</button>
      </form>

      <div className="row">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={filter === tab.id ? 'active' : undefined}
            onClick={() => setFilter(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {error && (
        <p className="error" onClick={() => setError(null)}>
          {error}
        </p>
      )}

      {loading ? (
        <p>Загрузка...</p>
      ) : (
        <TaskList
          tasks={tasks}
          filter={filter}
          onToggle={toggleTask}
          onDelete={deleteTask}
        />
      )}
    </>
  );
}

export default TodoPage;
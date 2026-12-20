// Тема 7: filter() -> map(), key={id}, empty state
const EMPTY = {
  all: 'Задач пока нет — добавьте первую!',
  active: 'Активных задач нет — всё сделано 🎉',
  done: 'Выполненных задач пока нет',
};

export default function TaskList({ tasks, filter, onToggle, onDelete }) {
  const visible = tasks.filter((t) => {
    if (filter === 'active') return !t.done;
    if (filter === 'done') return t.done;
    return true;
  });

  if (visible.length === 0) return <p className="muted">{EMPTY[filter]}</p>;

  return (
    <ul className="tasks">
      {visible.map((t) => (
        <li key={t.id}>
          <label>
            <input type="checkbox" checked={t.done} onChange={() => onToggle(t.id)} />
            <span className={t.done ? 'done' : undefined}>{t.title}</span>
          </label>
          <button onClick={() => onDelete(t.id)} aria-label="Удалить">✕</button>
        </li>
      ))}
    </ul>
  );
}

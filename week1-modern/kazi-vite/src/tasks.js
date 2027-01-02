export const FILTERS = Object.freeze({
  ALL: 'all',
  ACTIVE: 'active',
  COMPLETED: 'completed',
});

export function addTask(tasks, title, dueDate = '') {
  const trimmed = title.trim();
  if (!trimmed) return [...tasks];
  const task = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    title: trimmed,
    completed: false,
    dueDate,
  };
  return [...tasks, task];
}

export function toggleTask(tasks, id) {
  return tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
}

export function editTask(tasks, id, title) {
  const trimmed = title.trim();
  if (!trimmed) return [...tasks];
  return tasks.map((t) => (t.id === id ? { ...t, title: trimmed } : t));
}

export function deleteTask(tasks, id) {
  return tasks.filter((t) => t.id !== id);
}

export function clearCompleted(tasks) {
  return tasks.filter((t) => !t.completed);
}

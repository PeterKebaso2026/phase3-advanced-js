import { FILTERS } from './tasks.js';
import { dueLabel, formatDate } from './dates.js';

export function createTaskItem(task) {
  const li = document.createElement('li');
  li.dataset.id = task.id;
  li.className = task.completed ? 'task completed' : 'task';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = Boolean(task.completed);
  checkbox.dataset.action = 'toggle';

  const title = document.createElement('span');
  title.className = 'task-title';
  title.textContent = task.title;

  const meta = document.createElement('span');
  meta.className = 'task-meta';
  const formatted = formatDate(task.dueDate);
  const label = dueLabel(task.dueDate);
  meta.textContent = [formatted, label].filter(Boolean).join(' · ');

  const delBtn = document.createElement('button');
  delBtn.type = 'button';
  delBtn.dataset.action = 'delete';
  delBtn.textContent = 'Delete';

  li.append(checkbox, title, meta, delBtn);
  return li;
}

export function renderTasks(tasks, ui) {
  const listEl = document.querySelector('#task-list');
  if (!listEl) return;

  const query = (ui.search || '').trim().toLowerCase();
  const visible = tasks.filter((task) => {
    const matchesFilter =
      ui.filter === FILTERS.ACTIVE
        ? !task.completed
        : ui.filter === FILTERS.COMPLETED
          ? task.completed
          : true;
    const matchesSearch = !query || task.title.toLowerCase().includes(query);
    return matchesFilter && matchesSearch;
  });

  listEl.replaceChildren(...visible.map(createTaskItem));
}

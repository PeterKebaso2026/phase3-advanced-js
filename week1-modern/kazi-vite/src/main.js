import './style.css';
import {
  addTask,
  toggleTask,
  editTask,
  deleteTask,
  clearCompleted,
  FILTERS,
} from './tasks.js';
import { loadTasks, saveTasks } from './storage.js';
import { renderTasks } from './render.js';

let tasks = loadTasks();
const ui = { filter: FILTERS.ALL, search: '', editingId: null };

function update(newTasks) {
  tasks = newTasks;
  saveTasks(tasks);
  renderTasks(tasks, ui);
}

const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const dueInput = document.querySelector('#task-due');
const listEl = document.querySelector('#task-list');
const searchInput = document.querySelector('#task-search');
const clearBtn = document.querySelector('#clear-completed');

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!input?.value.trim()) return;
  update(addTask(tasks, input.value, dueInput?.value || ''));
  input.value = '';
  if (dueInput) dueInput.value = '';
});

listEl?.addEventListener('change', (e) => {
  const target = e.target;
  if (!(target instanceof HTMLInputElement) || target.dataset.action !== 'toggle') return;
  const id = target.closest('li')?.dataset.id;
  if (id) update(toggleTask(tasks, id));
});

listEl?.addEventListener('click', (e) => {
  const target = e.target;
  if (!(target instanceof HTMLElement) || target.dataset.action !== 'delete') return;
  const id = target.closest('li')?.dataset.id;
  if (id) update(deleteTask(tasks, id));
});

searchInput?.addEventListener('input', (e) => {
  ui.search = e.target.value;
  renderTasks(tasks, ui);
});

document.querySelectorAll('[data-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    ui.filter = btn.dataset.filter || FILTERS.ALL;
    renderTasks(tasks, ui);
  });
});

clearBtn?.addEventListener('click', () => {
  update(clearCompleted(tasks));
});

window.__kaziEditTask = editTask;

renderTasks(tasks, ui);

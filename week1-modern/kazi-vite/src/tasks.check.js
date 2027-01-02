import assert from 'node:assert/strict';
import { addTask, toggleTask, deleteTask } from './tasks.js';

const initial = [];
const afterAdd = addTask(initial, 'Inspect solar inverter');
assert.equal(initial.length, 0, 'addTask must not mutate original array');
assert.equal(afterAdd.length, 1);

const afterToggle = toggleTask(afterAdd, afterAdd[0].id);
assert.equal(afterToggle[0].completed, true);
assert.equal(afterAdd[0].completed, false, 'toggleTask must stay immutable');

const afterDelete = deleteTask(afterToggle, afterToggle[0].id);
assert.equal(afterDelete.length, 0);

console.log('tasks.check.js passed (3/3 assertions)');

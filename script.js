const form = document.getElementById('form');
const input = document.getElementById('input');
const list = document.getElementById('list');
const counter = document.getElementById('counter');

// Vazifalar brauzer xotirasida saqlanadi
let tasks = [];
try { tasks = JSON.parse(localStorage.getItem('tasks')) || []; } catch {}

function save() {
  try { localStorage.setItem('tasks', JSON.stringify(tasks)); } catch {}
  render();
}

function render() {
  list.innerHTML = '';
  tasks.forEach((task, i) => {
    const li = document.createElement('li');
    li.className = task.done ? 'done' : '';

    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = task.done;
    check.onchange = () => { task.done = check.checked; save(); };

    const span = document.createElement('span');
    span.textContent = task.text;

    const del = document.createElement('button');
    del.textContent = 'O‘chirish';
    del.onclick = () => { tasks.splice(i, 1); save(); };

    li.append(check, span, del);
    list.append(li);
  });
  const left = tasks.filter(t => !t.done).length;
  counter.textContent = tasks.length ? `${left} ta vazifa qoldi` : 'Birinchi vazifangizni qo‘shing';
}

form.onsubmit = (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ text, done: false });
  input.value = '';
  save();
};

render();
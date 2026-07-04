/* =========================================================
   Fofa Portfolio — planner.js
   Interactive Academic Planner: add, complete, filter, delete.
   State lives in a plain JS array (tasks) — no backend, no
   storage — everything here is DOM manipulation + events.
   ========================================================= */

(function () {
  const form = document.getElementById('task-form');
  const input = document.getElementById('task-input');
  const dateInput = document.getElementById('task-date');
  const list = document.getElementById('task-list');
  const emptyState = document.getElementById('empty-state');
  const summary = document.getElementById('task-summary');
  const filterButtons = document.querySelectorAll('.filter-tabs button');

  if (!form || !list) return; // only run this script on planner.html

  // ---- State ----
  let tasks = [
    { id: 1, text: 'Finish Data Structures assignment', due: '', completed: false },
    { id: 2, text: 'Read Chapter 4 for Database Systems', due: '', completed: false },
    { id: 3, text: 'Submit Web Design portfolio project', due: '', completed: true }
  ];
  let nextId = 4;
  let currentFilter = 'all';

  // ---- Render ----
  function render() {
    list.innerHTML = '';

    const visibleTasks = tasks.filter(function (task) {
      if (currentFilter === 'active') return !task.completed;
      if (currentFilter === 'completed') return task.completed;
      return true;
    });

    emptyState.style.display = visibleTasks.length === 0 ? 'block' : 'none';
    visibleTasks.forEach(function (task) {
      list.appendChild(buildTaskElement(task));
    });

    updateSummary();
  }

  function buildTaskElement(task) {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.completed ? ' completed' : '');
    li.dataset.id = task.id;

    const checkbox = document.createElement('button');
    checkbox.type = 'button';
    checkbox.className = 'task-checkbox' + (task.completed ? ' checked' : '');
    checkbox.setAttribute('aria-label', task.completed ? 'Mark task incomplete' : 'Mark task complete');
    checkbox.innerHTML = task.completed ? '&#10003;' : '';
    checkbox.addEventListener('click', function () { toggleTask(task.id); });
    li.appendChild(checkbox);

    const text = document.createElement('span');
    text.className = 'task-text';
    text.textContent = task.text;
    li.appendChild(text);

    if (task.due) {
      const due = document.createElement('span');
      due.className = 'task-due';
      due.textContent = 'Due ' + formatDate(task.due);
      li.appendChild(due);
    }

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'task-delete';
    deleteBtn.setAttribute('aria-label', 'Delete task');
    deleteBtn.innerHTML = '&#128465;';
    deleteBtn.addEventListener('click', function () { deleteTask(task.id); });
    li.appendChild(deleteBtn);

    return li;
  }

  function formatDate(dateStr) {
    const d = new Date(dateStr + 'T00:00:00');
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  }

  function updateSummary() {
    const total = tasks.length;
    const done = tasks.filter(function (t) { return t.completed; }).length;
    summary.textContent = total === 0
      ? 'No tasks yet — add your first one above.'
      : done + ' of ' + total + ' tasks completed';
  }

  // ---- Actions (arrays + functions) ----
  function addTask(text, due) {
    tasks.push({ id: nextId++, text: text, due: due, completed: false });
    render();
  }

  function toggleTask(id) {
    tasks = tasks.map(function (t) {
      return t.id === id ? Object.assign({}, t, { completed: !t.completed }) : t;
    });
    render();
  }

  function deleteTask(id) {
    const el = list.querySelector('[data-id="' + id + '"]');
    if (!el) {
      tasks = tasks.filter(function (t) { return t.id !== id; });
      render();
      return;
    }
    // let the fade-out transition play before actually removing the task
    el.classList.add('removing');
    setTimeout(function () {
      tasks = tasks.filter(function (t) { return t.id !== id; });
      render();
    }, 220);
  }

  // ---- Events ----
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) {
      input.focus();
      return;
    }
    addTask(text, dateInput.value);
    input.value = '';
    dateInput.value = '';
    input.focus();
  });

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterButtons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      render();
    });
  });

  render();
})();

const apiBase = window.TASKFLOW_API_URL || 'http://localhost:8000';
const statusElement = document.querySelector('#api-status');
const taskList = document.querySelector('#task-list');
const form = document.querySelector('#task-form');
const input = document.querySelector('#task-title');

const request = async (path, options = {}) => {
  const response = await fetch(`${apiBase}${path}`, {
    headers: { 'content-type': 'application/json' },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`Request failed with ${response.status}`);
  }

  return response.json();
};

const renderTasks = (tasks) => {
  taskList.innerHTML = '';

  for (const task of tasks) {
    const item = document.createElement('li');
    item.className = task.completed ? 'task task-complete' : 'task';

    const label = document.createElement('span');
    label.textContent = task.title;

    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = task.completed ? 'Reopen' : 'Complete';
    button.addEventListener('click', async () => {
      await request(`/api/tasks/${task.id}`, {
        method: 'PUT',
        body: JSON.stringify({ completed: !task.completed }),
      });
      await loadTasks();
    });

    item.append(label, button);
    taskList.append(item);
  }
};

const setStatus = (text, state = 'neutral') => {
  statusElement.textContent = text;
  statusElement.dataset.state = state;
};

const loadTasks = async () => {
  try {
    const health = await request('/health');
    setStatus(`${health.service}: ${health.status}`, 'ok');
    const payload = await request('/api/tasks');
    renderTasks(payload.tasks);
  } catch (error) {
    setStatus('API unavailable', 'error');
    taskList.innerHTML = `<li class="task-error">${error.message}</li>`;
  }
};

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const title = input.value.trim();

  if (!title) {
    return;
  }

  await request('/api/tasks', {
    method: 'POST',
    body: JSON.stringify({ title }),
  });
  input.value = '';
  await loadTasks();
});

loadTasks();

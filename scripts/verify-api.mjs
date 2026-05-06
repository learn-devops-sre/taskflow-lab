const apiBase = process.env.TASKFLOW_API_URL || 'http://localhost:8000';

const assert = (condition, message) => {
  if (!condition) {
    throw new Error(message);
  }
};

const request = async (path, options = {}) => {
  const response = await fetch(`${apiBase}${path}`, {
    headers: { 'content-type': 'application/json' },
    ...options,
  });
  const body = await response.json();
  return { response, body };
};

const health = await request('/health');
assert(health.response.status === 200, '/health should return HTTP 200');
assert(health.body.status === 'ok', '/health should return status ok');

const created = await request('/api/tasks', {
  method: 'POST',
  body: JSON.stringify({ title: 'Verify TaskFlow API' }),
});
assert(created.response.status === 201, 'POST /api/tasks should create a task');
assert(created.body.task.id, 'created task should have an id');

const listed = await request('/api/tasks');
assert(listed.response.status === 200, 'GET /api/tasks should return HTTP 200');
assert(Array.isArray(listed.body.tasks), 'GET /api/tasks should return a tasks array');

console.log('API verification passed.');

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createServer } from '../api/server.mjs';

const listen = async () => {
  const server = createServer();

  await new Promise((resolve) => {
    server.listen(0, '127.0.0.1', resolve);
  });

  const address = server.address();
  return {
    server,
    baseUrl: `http://127.0.0.1:${address.port}`,
  };
};

test('health endpoint reports ok', async () => {
  const { server, baseUrl } = await listen();

  try {
    const response = await fetch(`${baseUrl}/health`);
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(body.status, 'ok');
    assert.equal(body.service, 'taskflow-api');
  } finally {
    server.close();
  }
});

test('task lifecycle works through the API', async () => {
  const { server, baseUrl } = await listen();

  try {
    const created = await fetch(`${baseUrl}/api/tasks`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ title: 'Write a Dockerfile later' }),
    });
    const createdBody = await created.json();

    assert.equal(created.status, 201);
    assert.ok(createdBody.task.id);

    const updated = await fetch(`${baseUrl}/api/tasks/${createdBody.task.id}`, {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ completed: true }),
    });
    const updatedBody = await updated.json();

    assert.equal(updated.status, 200);
    assert.equal(updatedBody.task.completed, true);
  } finally {
    server.close();
  }
});

import http from 'node:http';
import { randomUUID } from 'node:crypto';

const port = Number(process.env.PORT || 8000);

const tasks = [
  {
    id: randomUUID(),
    title: 'Read the current module exercise',
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: randomUUID(),
    title: 'Verify the app locally before changing Docker setup',
    completed: false,
    createdAt: new Date().toISOString(),
  },
];

const sendJson = (res, statusCode, payload) => {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'content-type': 'application/json; charset=utf-8',
    'content-length': Buffer.byteLength(body),
    'access-control-allow-origin': '*',
    'access-control-allow-methods': 'GET,POST,PUT,DELETE,OPTIONS',
    'access-control-allow-headers': 'content-type',
  });
  res.end(body);
};

const readJson = async (req) => {
  const chunks = [];

  for await (const chunk of req) {
    chunks.push(chunk);
  }

  if (!chunks.length) {
    return {};
  }

  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
};

const getTaskId = (pathname) => {
  const match = pathname.match(/^\/api\/tasks\/([^/]+)$/);
  return match ? decodeURIComponent(match[1]) : null;
};

export const createServer = () =>
  http.createServer(async (req, res) => {
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

    if (req.method === 'OPTIONS') {
      sendJson(res, 204, {});
      return;
    }

    if (req.method === 'GET' && url.pathname === '/health') {
      sendJson(res, 200, {
        status: 'ok',
        service: 'taskflow-api',
        storage: 'memory',
        timestamp: new Date().toISOString(),
      });
      return;
    }

    if (req.method === 'GET' && url.pathname === '/api/tasks') {
      sendJson(res, 200, { tasks });
      return;
    }

    if (req.method === 'POST' && url.pathname === '/api/tasks') {
      const payload = await readJson(req);
      const title = String(payload.title || '').trim();

      if (!title) {
        sendJson(res, 400, { error: 'Task title is required.' });
        return;
      }

      const task = {
        id: randomUUID(),
        title,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      tasks.push(task);
      sendJson(res, 201, { task });
      return;
    }

    const taskId = getTaskId(url.pathname);

    if (taskId && req.method === 'GET') {
      const task = tasks.find((item) => item.id === taskId);
      sendJson(res, task ? 200 : 404, task ? { task } : { error: 'Task not found.' });
      return;
    }

    if (taskId && req.method === 'PUT') {
      const task = tasks.find((item) => item.id === taskId);

      if (!task) {
        sendJson(res, 404, { error: 'Task not found.' });
        return;
      }

      const payload = await readJson(req);

      if (typeof payload.title === 'string') {
        task.title = payload.title.trim() || task.title;
      }

      if (typeof payload.completed === 'boolean') {
        task.completed = payload.completed;
      }

      sendJson(res, 200, { task });
      return;
    }

    if (taskId && req.method === 'DELETE') {
      const taskIndex = tasks.findIndex((item) => item.id === taskId);

      if (taskIndex === -1) {
        sendJson(res, 404, { error: 'Task not found.' });
        return;
      }

      tasks.splice(taskIndex, 1);
      sendJson(res, 200, { deleted: true });
      return;
    }

    sendJson(res, 404, { error: 'Route not found.' });
  });

if (import.meta.url === `file://${process.argv[1]}`) {
  createServer().listen(port, () => {
    console.log(`TaskFlow API listening on http://localhost:${port}`);
  });
}

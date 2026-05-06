import { spawn } from 'node:child_process';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const api = spawn('node', ['api/server.mjs'], {
  stdio: ['ignore', 'pipe', 'pipe'],
  env: { ...process.env, PORT: '8000' },
});

api.stdout.on('data', (chunk) => process.stdout.write(`[api] ${chunk}`));
api.stderr.on('data', (chunk) => process.stderr.write(`[api] ${chunk}`));

try {
  await wait(500);
  const health = await fetch('http://localhost:8000/health');

  if (health.status !== 200) {
    throw new Error(`Expected /health to return 200, got ${health.status}`);
  }

  const payload = await health.json();

  if (payload.status !== 'ok') {
    throw new Error('Expected /health payload status to be ok');
  }

  console.log('Local verification passed.');
} finally {
  api.kill('SIGTERM');
}

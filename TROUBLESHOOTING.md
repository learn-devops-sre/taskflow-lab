# Troubleshooting

## `npm install` fails

Confirm Node.js is version 20 or newer:

```sh
node --version
```

## API port is already in use

The API uses port `8000` by default.

Run it on another port:

```sh
PORT=8010 npm run dev:api
```

## Frontend port is already in use

The frontend uses port `5173` by default.

Run it on another port:

```sh
FRONTEND_PORT=5174 npm run dev:frontend
```

## Frontend says API unavailable

Check the API directly:

```sh
curl http://localhost:8000/health
```

If that fails, start the API:

```sh
npm run dev:api
```

## Task data disappears

That is expected in the starter state.

The API uses in-memory data at first. Later Docker persistence exercises will add PostgreSQL and durable storage.

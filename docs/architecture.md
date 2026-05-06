# TaskFlow Lab Architecture

TaskFlow Lab starts as a small local application:

```text
Browser frontend
       |
       v
Node.js API
       |
       v
In-memory task store
```

The Docker course evolves it toward:

```text
Browser frontend
       |
       v
Reverse proxy
       |
       v
API ---- PostgreSQL
 |
 v
Redis ---- Worker
```

## Starter Services

| Service | Status | Purpose |
| --- | --- | --- |
| frontend | active | Browser UI for tasks |
| api | active | REST API and task state |
| worker | placeholder | Future background processing |
| postgres | future | Durable task storage |
| redis | future | Cache and queue support |
| nginx | future | Production edge and static serving |

## Starter API Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/health` | Health check |
| GET | `/api/tasks` | List tasks |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks/:id` | Read one task |
| PUT | `/api/tasks/:id` | Update one task |
| DELETE | `/api/tasks/:id` | Delete one task |

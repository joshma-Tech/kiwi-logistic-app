# 0005 — Project Folder Structure

> **Superseded 10 Dec 2026 by ADR 0007:** each service now owns its own `backend/` and `frontend/` (SIMS-style), with an MVC backend (routes → controllers → models, raw SQL). Kept for history.

Closes the folder-structure discussion carried over from Task 2.0 / 2.1.
Must be in place before WBS 2.1.5 (React login page).

## Decision

**Option B: backend microservices under `services/`, plus ONE shared React
frontend organised into one folder per service.**

```
kiwi-logistic-app/
├── services/
│   ├── api-gateway-service/      (port 4000, no database)
│   ├── auth-service/             (port 4001)
│   │   ├── src/
│   │   │   ├── index.js          front door: middleware, mount routers, 404, error handler
│   │   │   ├── routes/           express.Router — which URL goes where
│   │   │   ├── middleware/       own checkpoints (e.g. requireAuth in 2.1.4)
│   │   │   ├── services/         business logic (e.g. AuthService)
│   │   │   ├── repositories/     raw parameterised SQL (e.g. UserRepository)
│   │   │   ├── utils/            small helpers, created when the first one is needed
│   │   │   └── db/pool.js        pg Pool, reads process.env
│   │   ├── package.json
│   │   ├── .env                  (gitignored)
│   │   └── .env.example          (committed, keys only)
│   ├── branch-service/           (same shape, port 4002)
│   ├── product-service/          (4003)
│   ├── warehouse-service/        (4004)
│   ├── inventory-service/        (4005)
│   ├── stock-service/            (4006)
│   ├── outbound-service/         (4007)
│   └── readiness-service/        (4008)
├── frontend/                     ONE React app
│   ├── public/                   static files served as-is (favicon, logo)
│   └── src/
│       ├── pages/<service>/      e.g. pages/auth/, pages/inventory/
│       ├── components/           shared navbar, layout
│       ├── styles/               global CSS (colours, fonts, layout)
│       └── api/                  one file per backend (authApi.js, ...)
├── database/                     one schema file per service
├── docs/decisions/
├── docker-compose.yml            (added in 2.1.6)
└── README.md
```

Each service has no `backend/` subfolder: the service folder IS the backend.

## Options considered

- **A — per-service frontends** (each service folder holds `backend/` +
  `frontend/`, 8 React apps). Full end-to-end ownership per service, but:
  17 Node projects/containers instead of 10; login token is stored per
  browser origin (port), so each app needs its own login until a gateway
  serves them under one address; navbar/layout duplicated or needing a
  shared package. Pays off mainly for many independent teams.
- **B — one frontend, folders per service** (chosen).

Prior experience: the SIMS R&D project (6-person team) used a mostly
per-service layout (option A). It worked there because each developer
owned a service, but it needed a shared shell (global-frontend) and the
layout drifted over time (e.g. product-frontend separate from
product-service). Those benefits depend on team size; Kiwi is solo.

## Why B

- Microservices split the backend; one website in front is the common
  industry setup and easy to explain in interviews.
- One login, one navbar, one dev server.
- "Finish one service at a time" still works: build
  `services/<x>-service/` and `frontend/src/pages/<x>/` together.
- Solo project: fewer moving parts to run and maintain.

## Consequences

- Move `services/auth-service/backend/*` up into `services/auth-service/`.
- Move `services/auth-service/frontend/` to root `frontend/`;
  rename `src/services/` to `src/api/` (avoids confusion with backend
  services); add `src/pages/auth/`.
- Run auth-service scripts from `services/auth-service/` (dotenv reads
  `.env` from the working directory).
- Phase 3 gateway (port 4000) becomes the single address the frontend calls.
- Backends serve JSON only: no public/ or CSS inside services. All static
  files and styles live in frontend/.
- Services never read each other's files or databases; they talk over
  HTTP (JSON), via the gateway from Phase 3.
- Each service has its own package.json and node_modules (no root modules
  folder), so each can be built into its own Docker container.

Status: Decided 21 Nov 2026, confirmed 23 Nov 2026 after comparing with SIMS (Phase 2, Task 2.1.2b)

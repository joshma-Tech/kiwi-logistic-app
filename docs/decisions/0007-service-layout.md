# 0007 — Service Layout: backend + frontend per service, MVC backend

Replaces ADR 0005 Option B (one shared `frontend/`) and the inside-`src/`
layout from ADR 0005 (routes → services → repositories).

## Decision

**Every Kiwi service owns its own `backend/` and `frontend/`** (SIMS-style).
Build one service end to end, then move on to the next.

```
kiwi-logistic-app/
├── services/
│   ├── auth-service/
│   │   ├── backend/
│   │   │   ├── src/
│   │   │   │   ├── index.js       front door: middleware, routers, 404, error handler
│   │   │   │   ├── routes/        URL map only (auth.routes.js)
│   │   │   │   ├── controllers/   read req, decide, send res (authController.js)
│   │   │   │   ├── models/        raw SQL classes (User.js), no ORM
│   │   │   │   ├── middleware/    checkpoints, e.g. requireAuth (2.1.4)
│   │   │   │   └── db/            pool.js
│   │   │   ├── migrations/        .sql files that create/change this service's tables
│   │   │   ├── seeders/           one-off starting-data scripts (seed-user.js)
│   │   │   ├── package.json
│   │   │   └── .env               (gitignored)
│   │   └── frontend/              this service's React app (built in 2.1.5)
│   └── <next>-service/            same shape (Phase 3)
├── database/schema.sql            Phase 1 monolith record (history only)
└── docs/
```

- Backends serve JSON only; services talk to each other over HTTP.
- Raw parameterised SQL + PostgreSQL stay locked. Models are hand-written
  classes, not Sequelize.
- `services/` (business-logic layer), `views/` and `utils/` are not created
  until needed.

## Why

- Same shape as SIMS (AUT team project): familiar, and each service is a
  self-contained unit to finish before starting the next. Good discipline.
- MVC folder names are widely recognised by employers and in tutorials.
- `migrations/` and `seeders/` match common Node conventions while staying
  plain files.

## Consequences

- Run backend commands from `services/auth-service/backend/` (dotenv reads
  `.env` from there).
- **Open question, parked until Phase 3:** how a user moves between several
  service frontends as one app. SIMS used a host shell + Module Federation
  (`@originjs/vite-plugin-federation`). Decide with its own ADR before the
  second service gets a frontend.
- Ports: each frontend needs its own dev port (Vite default 5173 for auth).
- Root `frontend/` (empty placeholders from ADR 0005) is removed.

Status: Decided 10 Dec 2026 (Phase 2, during Task 2.1.3.5)

# Kiwi-Logistic

**A warehouse-first Third-Party Logistics (3PL) web application built for small businesses and electronics retailers in Auckland, New Zealand.**

> **Project Status:** Active Solo Portfolio Build — **Phase 2 (Building `auth-service` end-to-end)**  
> **Author:** Josh Ma (`joshma-Tech`) · Bachelor of Computer Science Graduate (AUT, Auckland, NZ)

---

## Why Kiwi-Logistic Exists

Large freight carriers in New Zealand (such as Mainfreight and DHL Express) are built for **high-volume national and international freight** — not for small local businesses that need affordable storage and fast local fulfilment.

Small New Zealand businesses and local retailers regularly face three operational pain points:
- **No affordable short-term storage** for smaller stock volumes without leasing and managing their own warehouse.
- **Poor stock visibility** — staff and retail partners struggle to see exactly what stock is stored, in which bin, and whether it is ready to ship.
- **Slow, manual dispatch coordination** — leading to stock discrepancies, picking delays, and inconsistent local delivery.

---

## What Kiwi-Logistic Solves

Kiwi-Logistic is designed as a **technology-first, third-party warehouse vendor (3PL)** operating locally in Auckland:

- **Shared Local Storage as a Service:** Small businesses and retail partners — including opportunities to partner with local electronics retailers such as **PB Tech** (or similar NZ retailers) — can **rent storage space**, store inventory safely in a local facility, and pay per storage unit and dispatch run rather than running their own warehouse.
- **Reliable Local NZ Fulfilment (7–30 Days Max):** Gives partners predictable, affordable **local New Zealand delivery within a 7–30 day maximum window**, backed by clear warehouse tracking from arrival to dispatch.
- **Warehouse-First Operational Truth:** Focuses first on the three foundations that stop warehouse mistakes before stock ever leaves the building:
  1. **Stock Visibility** — know exact quantities and physical bin/zone locations at all times (including quarantine Zone D for defective stock).
  2. **Operational Control** — every inbound, outbound, transfer, and adjustment is recorded in an **append-only audit trail** (no hard deletes).
  3. **Dispatch Readiness** — supervisors verify outbound orders before dispatch, while **customers/partners** get **read-only access to track their own orders**.

---

## End-to-End Warehouse Workflow

```text
Receive Stock  ──▶  Assign Bin / Zone  ──▶  Live Inventory Visibility  ──▶  Outbound Request  ──▶  Pick Stock  ──▶  Readiness Check  ──▶  Dispatch
```

**Four user roles** ([ADR 0006](docs/decisions/0006-user-roles.md)):
- **`warehouse_operator`** — receives stock, assigns bins, moves and picks items.
- **`supervisor`** — monitors the floor, approves work, and confirms dispatch readiness.
- **`branch_manager`** — oversees stock and replenishment for their retail branch.
- **`customer`** — external retail partner with **read-only visibility of their own orders and readiness status**.

---

## How It Is Built (Deliberate, Not Over-Engineered)

Kiwi-Logistic is built solo with **clean engineering fundamentals** rather than black-box abstractions:

- **Microservices Architecture (Database-per-Service):** Designed as **8 focused services + 1 API Gateway** ([ADR 0004](docs/decisions/0004-service-ports.md)), built **one vertical slice end-to-end at a time** ([ADR 0007](docs/decisions/0007-service-layout.md)) so each proven service becomes the template for the next.
- **Core Stack:** **React + Vite** (frontend) · **Node.js + Express 5** (REST APIs) · **PostgreSQL 17** with **raw parameterised SQL** (no ORM, for genuine SQL fluency and SQL-injection safety) · **JWT + `bcryptjs`** authentication · **Docker Compose** (for isolated per-service containers).
- **Documented Decisions:** Architectural trade-offs are tracked as lightweight **Architecture Decision Records (ADRs)** in [`docs/decisions/`](docs/decisions/).

---

## Project Roadmap & Current Progress

| Phase | Focus | Status |
| :--- | :--- | :--- |
| **Phase 0** | NZ logistics market research, 10 warehouse pain points, 3PL business rationale | ✅ **Done** |
| **Phase 1** | Warehouse-first MVP boundary, end-to-end workflow, 9-entity ERD & PostgreSQL schema | ✅ **Done** |
| **Phase 2** | Build **`auth-service`** end-to-end (Express API, `bcryptjs` login, JWT + `requireAuth` middleware, React login page, Docker Compose, hardening & tests) | 🟠 **In Progress** *(Task 2.1.4: JWT & `requireAuth`)* |
| **Phase 3** | Replicate the service template across core warehouse services (`branch`, `product`, `warehouse`, `inventory`, `stock`, `outbound`, `readiness`) + `api-gateway` | ⬜ Planned |
| **Phase 4** | Weather-aware **EV dispatch decision-support** concept for Auckland + final portfolio polish | ⬜ Future Concept |

---

## Repository Structure

```text
kiwi-logistic-app/
├── services/
│   └── auth-service/          # First vertical slice (port 4001, kiwi_auth_db)
│       ├── backend/           # Express 5 MVC API (routes, controllers, models, middleware, migrations, seeders)
│       └── frontend/          # React + Vite UI (upcoming in Task 2.1.5)
├── database/
│   └── schema.sql             # Phase 1 full 9-entity PostgreSQL reference schema
└── docs/
    └── decisions/             # Architecture Decision Records (ADR 0004–0007)
```

---

## Running `auth-service` Locally (Current Slice)

1. Navigate to `services/auth-service/backend/`
2. Copy `.env.example` to `.env` and fill in your local PostgreSQL credentials and a `JWT_SECRET`.
3. Create the `kiwi_auth_db` database in PostgreSQL and run `migrations/001-create-user-table.sql`.
4. Install dependencies and seed the initial test user:
   ```bash
   npm install
   node seeders/seed-user.js
   npm run dev
   ```
5. Verify the service is running at `http://localhost:4001/health`.

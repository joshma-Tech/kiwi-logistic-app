# 0006 — User Roles for auth-service (MVP)

Closes the DISCUSS item "User roles: clients vs companies?" before the
first user is seeded (WBS 2.1.3.4b), and adds the `customer` role
(WBS 2.1.3.4e).

## Decision

auth-service has **four** login roles, enforced by the `"user"` table's
CHECK constraint (`services/auth-service/backend/migrations/001-create-user-table.sql`):

| Role                 | Who                                      | Can do (MVP)                          |
|----------------------|------------------------------------------|---------------------------------------|
| `warehouse_operator` | Staff who receive, move and pick stock    | Day-to-day warehouse work              |
| `supervisor`         | Checks and approves warehouse work        | Approve / check readiness              |
| `branch_manager`     | Oversees a branch's stock and readiness   | See and manage the whole branch        |
| `customer`           | A client of the warehouse (outside staff) | **Read-only, own data only** (e.g. their outbound requests and readiness status) |

Companies are **not** login roles. They are records that staff and
customers belong to, and will become their own tables in the services
that need them (Phase 3–4, e.g. `company`, `branch`).

The seed user (2.1.3.4c) gets the role `supervisor`.

## Why

- Matches the warehouse-first MVP workflow from Phase 1 (three staff roles).
- `customer` added 7 Dec 2026: the app should let a warehouse's clients
  log in and check on their own orders, which is a common feature of
  real logistics systems and a stronger portfolio story.
- Customers log in through the same auth-service (one front door), so
  only one CHECK value changes now. Nothing else is built for them yet.
- Keeps auth-service small: it answers "who is logged in and what role do
  they have?", not "which company owns what".

## Consequences

- The live `kiwi_auth_db` table needs its CHECK constraint replaced
  (`ALTER TABLE ... DROP CONSTRAINT ... ADD CONSTRAINT ...`), not just the
  `.sql` file edited.
- JWTs issued in 2.1.4 carry the user's `role`, so later services can
  check permissions.
- **Customers must only ever see their own data.** Later services must
  filter by the customer's company, not just check the role. Linking a
  customer to a company (e.g. a `company_id`) is decided when the first
  service that customers use is built (Phase 3), with its own ADR.
- Exact customer screens are out of scope until then.

Status: Decided 7 Dec 2026 (Phase 2, Tasks 2.1.3.4b and 2.1.3.4e)

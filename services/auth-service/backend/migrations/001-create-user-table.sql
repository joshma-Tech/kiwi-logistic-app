-- =============================================================
-- auth-service — migration 001: create the "user" table
-- Closes WBS task 2.0.3: extract the "user" table into
-- auth-service's own schema (kiwi_auth_db), per the
-- database-per-service decision in ADR 0002.
--
-- Source: database/schema.sql (Phase 1 monolith schema, entity #1
-- of the Task 1.2 ERD). Copied as-is — no new columns, no new logic.
--
-- Location: moved here from database/auth-service-user-schema.sql on
-- 10 Dec 2026 (ADR 0007). Roles: 4 incl. 'customer' (ADR 0006); the live
-- kiwi_auth_db was updated with ALTER TABLE (constraint user_role_check).
--
-- Cross-service note (for later, not acted on now): in the Phase 1
-- monolith, branch.manager_id, warehouse_location.occupied_by,
-- stock.performed_by, inventory.updated_by, outbound_request
-- .created_by/updated_by, outbound_request_line.picked_by, and
-- readiness.checked_by all had real FOREIGN KEY references to this
-- table. Once those tables move to their own service databases in
-- Phase 3, those references can no longer be enforced as DB-level
-- foreign keys across separate databases — referential integrity
-- for user_id will need to be handled at the application layer.
-- =============================================================

CREATE TABLE "user" (
    user_id     SERIAL PRIMARY KEY,
    name        VARCHAR(100)        NOT NULL,
    email       VARCHAR(150)        NOT NULL UNIQUE,
    password    VARCHAR(255)        NOT NULL,
    role        VARCHAR(30)         NOT NULL CHECK (role IN ('warehouse_operator', 'supervisor', 'branch_manager', 'customer')),
    created_at  TIMESTAMP           NOT NULL DEFAULT NOW()
);

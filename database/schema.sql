-- =============================================================
-- Kiwi-Logistic — schema.sql
-- PostgreSQL schema for all 9 entities (Task 1.2 ERD v1)
-- Tables created in FK-dependency order
-- NO ORM — raw SQL only
-- =============================================================

-- Drop tables in reverse order to avoid FK conflicts on re-run
DROP TABLE IF EXISTS readiness CASCADE;
DROP TABLE IF EXISTS outbound_request_line CASCADE;
DROP TABLE IF EXISTS outbound_request CASCADE;
DROP TABLE IF EXISTS stock CASCADE;
DROP TABLE IF EXISTS inventory CASCADE;
DROP TABLE IF EXISTS warehouse_location CASCADE;
DROP TABLE IF EXISTS product CASCADE;
DROP TABLE IF EXISTS branch CASCADE;
DROP TABLE IF EXISTS "user" CASCADE;

-- =============================================================
-- 1. user
-- =============================================================
CREATE TABLE "user" (
    user_id     SERIAL PRIMARY KEY,
    name        VARCHAR(100)        NOT NULL,
    email       VARCHAR(150)        NOT NULL UNIQUE,
    password    VARCHAR(255)        NOT NULL,
    role        VARCHAR(30)         NOT NULL CHECK (role IN ('warehouse_operator', 'supervisor', 'branch_manager')),
    created_at  TIMESTAMP           NOT NULL DEFAULT NOW()
);

-- =============================================================
-- 2. branch
-- =============================================================
CREATE TABLE branch (
    branch_id   SERIAL PRIMARY KEY,
    manager_id  INT                 REFERENCES "user"(user_id),
    branch_name VARCHAR(150)        NOT NULL,
    address     VARCHAR(255)        NOT NULL,
    phone       VARCHAR(30),
    created_at  TIMESTAMP           NOT NULL DEFAULT NOW()
);

-- =============================================================
-- 3. product
-- =============================================================
CREATE TABLE product (
    product_id      SERIAL PRIMARY KEY,
    branch_id       INT             NOT NULL REFERENCES branch(branch_id),
    created_by      INT             NOT NULL REFERENCES "user"(user_id),
    updated_by      INT             REFERENCES "user"(user_id),
    product_name    VARCHAR(200)    NOT NULL,
    product_type    VARCHAR(100),
    product_size    VARCHAR(50),
    product_weight  NUMERIC(8,2),
    product_height  NUMERIC(8,2),
    product_width   NUMERIC(8,2),
    description     TEXT,
    product_status  VARCHAR(20)     NOT NULL DEFAULT 'active'
                                    CHECK (product_status IN ('active', 'defective', 'discontinued')),
    storage_rate    NUMERIC(10,2)   NOT NULL DEFAULT 0.00,
    notes           TEXT,
    created_at      TIMESTAMP       NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMP
);

-- =============================================================
-- 4. warehouse_location
-- =============================================================
CREATE TABLE warehouse_location (
    location_id     SERIAL PRIMARY KEY,
    occupied_by     INT             REFERENCES "user"(user_id),   -- NULL = bin is empty
    bin_code        VARCHAR(20)     NOT NULL UNIQUE,
    zone_code       VARCHAR(5)      NOT NULL,                      -- 'D' = defective/quarantine
    aisle_number    VARCHAR(10)     NOT NULL,
    size_category   VARCHAR(20)     NOT NULL,
    is_occupied     BOOLEAN         NOT NULL DEFAULT FALSE,
    when_occupied   TIMESTAMP,
    max_capacity    INT             NOT NULL DEFAULT 1,
    created_at      TIMESTAMP       NOT NULL DEFAULT NOW()
);

-- =============================================================
-- 5. inventory  (COMPOSITE PRIMARY KEY — no inventory_id)
-- =============================================================
CREATE TABLE inventory (
    product_id          INT         NOT NULL REFERENCES product(product_id),
    location_id         INT         NOT NULL REFERENCES warehouse_location(location_id),
    updated_by          INT         REFERENCES "user"(user_id),
    quantity            INT         NOT NULL DEFAULT 0 CHECK (quantity >= 0),
    min_threshold       INT         NOT NULL DEFAULT 0,
    inventory_status    VARCHAR(20) NOT NULL DEFAULT 'available'
                                    CHECK (inventory_status IN ('available', 'reserved', 'defective', 'empty')),
    created_at          TIMESTAMP   NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMP,
    PRIMARY KEY (product_id, location_id)
);

-- =============================================================
-- 6. stock  (append-only audit log — no updates, no deletes)
-- =============================================================
CREATE TABLE stock (
    stock_id        SERIAL PRIMARY KEY,
    product_id      INT             NOT NULL REFERENCES product(product_id),
    location_id     INT             NOT NULL REFERENCES warehouse_location(location_id),
    performed_by    INT             REFERENCES "user"(user_id),
    updated_by      INT             REFERENCES "user"(user_id),
    movement_type   VARCHAR(20)     NOT NULL
                                    CHECK (movement_type IN ('inbound', 'outbound', 'adjustment', 'transfer')),
    quantity        INT             NOT NULL,
    notes           TEXT,
    created_at      TIMESTAMP       NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMP
);

-- =============================================================
-- 7. outbound_request
-- =============================================================
CREATE TABLE outbound_request (
    outbound_request_id     SERIAL PRIMARY KEY,
    branch_id               INT         NOT NULL REFERENCES branch(branch_id),
    created_by              INT         NOT NULL REFERENCES "user"(user_id),
    updated_by              INT         REFERENCES "user"(user_id),
    request_at              TIMESTAMP   NOT NULL DEFAULT NOW(),
    outbound_request_status VARCHAR(20) NOT NULL DEFAULT 'pending'
                                        CHECK (outbound_request_status IN ('pending', 'picking', 'ready', 'dispatched')),
    created_at              TIMESTAMP   NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMP
);

-- =============================================================
-- 8. outbound_request_line
-- =============================================================
CREATE TABLE outbound_request_line (
    outbound_line_id        SERIAL PRIMARY KEY,
    outbound_request_id     INT         NOT NULL REFERENCES outbound_request(outbound_request_id),
    product_id              INT         NOT NULL REFERENCES product(product_id),
    picked_by               INT         REFERENCES "user"(user_id),
    line_number             INT         NOT NULL,
    quantity_requested      INT         NOT NULL CHECK (quantity_requested > 0),
    quantity_picked         INT         NOT NULL DEFAULT 0 CHECK (quantity_picked >= 0),
    line_status             VARCHAR(20) NOT NULL DEFAULT 'pending'
                                        CHECK (line_status IN ('pending', 'picked', 'short', 'cancelled')),
    notes                   TEXT,
    created_at              TIMESTAMP   NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMP
);

-- =============================================================
-- 9. readiness
-- =============================================================
CREATE TABLE readiness (
    readiness_id            SERIAL PRIMARY KEY,
    outbound_request_id     INT         NOT NULL REFERENCES outbound_request(outbound_request_id),
    checked_by              INT         REFERENCES "user"(user_id),
    readiness_status        VARCHAR(20) NOT NULL DEFAULT 'in_progress'
                                        CHECK (readiness_status IN ('blocked', 'in_progress', 'ready')),
    fault_side              VARCHAR(20) NOT NULL DEFAULT 'none'
                                        CHECK (fault_side IN ('warehouse', 'partner', 'none')),
    fault_notes             TEXT,
    checked_at              TIMESTAMP,
    created_at              TIMESTAMP   NOT NULL DEFAULT NOW()
);

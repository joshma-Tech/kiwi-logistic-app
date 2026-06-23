-- =============================================================
-- Kiwi-Logistic — seed.sql
-- Sample data for development and testing
-- Runs automatically after schema.sql on first container start
-- =============================================================

-- =============================================================
-- 1. Users (3 total: 1 supervisor, 2 warehouse operators)
-- =============================================================
INSERT INTO "user" (name, email, password, role) VALUES
  ('Sarah Kim',    'sarah.kim@kiwi-logistic.co.nz',   'hashed_password_1', 'supervisor'),
  ('Liam Tane',    'liam.tane@kiwi-logistic.co.nz',   'hashed_password_2', 'warehouse_operator'),
  ('Priya Patel',  'priya.patel@kiwi-logistic.co.nz', 'hashed_password_3', 'warehouse_operator');

-- =============================================================
-- 2. Branches (2 retail partner branches)
-- =============================================================
INSERT INTO branch (manager_id, branch_name, address, phone) VALUES
  (1, 'PB Tech Mt Albert',        '1 Carrington Rd, Mt Albert, Auckland 1025',      '09 815 0000'),
  (1, 'Noel Leeming Henderson',   '100 Central Park Dr, Henderson, Auckland 0610',  '09 837 0000');

-- =============================================================
-- 3. Products (3 electronics items — belong to PB Tech)
-- =============================================================
INSERT INTO product (branch_id, created_by, updated_by, product_name, product_type, product_size, product_weight, product_height, product_width, description, product_status, storage_rate) VALUES
  (1, 1, 1, 'Dell Latitude 5540 Laptop',    'Laptop',   'Medium', 1.70, 22.0, 35.0, '15.6-inch business laptop, Intel i5, 16GB RAM', 'active', 2.50),
  (1, 1, 1, 'LG 27" 4K Monitor',            'Monitor',  'Large',  5.80, 62.0, 62.0, '27-inch 4K UHD display, USB-C, IPS panel',      'active', 3.00),
  (1, 1, 1, 'Logitech MX Keys Keyboard',    'Keyboard', 'Small',  0.81,  2.0, 43.0, 'Wireless keyboard, multi-device, backlit',       'active', 0.80);

-- =============================================================
-- 4. Warehouse Locations (4 bins: zones A, B, D)
-- =============================================================
INSERT INTO warehouse_location (bin_code, zone_code, aisle_number, size_category, is_occupied, max_capacity) VALUES
  ('A-01-001', 'A', '01', 'Medium', FALSE, 20),
  ('A-01-002', 'A', '01', 'Large',  FALSE, 10),
  ('B-02-001', 'B', '02', 'Small',  FALSE, 50),
  ('D-01-001', 'D', '01', 'Medium', FALSE, 20);

-- =============================================================
-- 5. Inventory (products assigned to bins with quantities)
-- =============================================================
INSERT INTO inventory (product_id, location_id, updated_by, quantity, min_threshold, inventory_status) VALUES
  (1, 1, 1, 15, 5,  'available'),   -- Laptops in bin A-01-001
  (2, 2, 1, 8,  2,  'available'),   -- Monitors in bin A-01-002
  (3, 3, 1, 40, 10, 'available');   -- Keyboards in bin B-02-001

-- =============================================================
-- 6. Stock movements (inbound audit log — 3 initial receipts)
-- =============================================================
INSERT INTO stock (product_id, location_id, performed_by, movement_type, quantity, notes) VALUES
  (1, 1, 2, 'inbound', 15, 'Initial stock receipt — Dell laptops from PB Tech'),
  (2, 2, 2, 'inbound', 8,  'Initial stock receipt — LG monitors from PB Tech'),
  (3, 3, 3, 'inbound', 40, 'Initial stock receipt — Logitech keyboards from PB Tech');

-- =============================================================
-- 7. Outbound Request (1 request from Noel Leeming Henderson)
-- =============================================================
INSERT INTO outbound_request (branch_id, created_by, updated_by, outbound_request_status) VALUES
  (2, 1, 1, 'picking');

-- =============================================================
-- 8. Outbound Request Lines (2 lines on the request above)
-- =============================================================
INSERT INTO outbound_request_line (outbound_request_id, product_id, picked_by, line_number, quantity_requested, quantity_picked, line_status) VALUES
  (1, 1, 2, 1, 3, 3, 'picked'),    -- 3 laptops — fully picked by Liam
  (1, 3, 3, 2, 10, 8, 'short');    -- 10 keyboards requested, only 8 picked — short pick

-- =============================================================
-- 9. Readiness (check on the outbound request above)
-- =============================================================
INSERT INTO readiness (outbound_request_id, checked_by, readiness_status, fault_side, fault_notes, checked_at) VALUES
  (1, 1, 'blocked', 'warehouse', 'Line 2 short pick — only 8 of 10 keyboards available. Awaiting restock before dispatch.', NOW());

# 0004 — Service Ports and Database Table

Companion reference to ADR 0002 (Tech Stack Decision). Closes WBS task 2.0.2.

Locks the port and database name for each of the 8 services + gateway, per the
database-per-service architecture decision in ADR 0002/0003. No new decisions
made here — this is the port/DB table agreed during Task 2.0 discussion, moved
from chat into the repo.

| Service               | Port | Database          |
|------------------------|------|--------------------|
| api-gateway-service    | 4000 | (no database)      |
| auth-service            | 4001 | kiwi_auth_db       |
| branch-service          | 4002 | kiwi_branch_db     |
| product-service         | 4003 | kiwi_product_db    |
| warehouse-service       | 4004 | kiwi_warehouse_db  |
| inventory-service       | 4005 | kiwi_inventory_db  |
| stock-service            | 4006 | kiwi_stock_db      |
| outbound-service         | 4007 | kiwi_outbound_db   |
| readiness-service        | 4008 | kiwi_readiness_db  |

Status: Decided — Phase 2, Task 2.0 (Week 1)

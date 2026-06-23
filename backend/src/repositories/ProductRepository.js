// =============================================================
// ProductRepository.js — OOP Repository Pattern
// All raw SQL for the product table lives here.
// No ORM — we write SQL directly and pass it to the pool.
// =============================================================

const pool = require('../db/pool');

class ProductRepository {

  // -----------------------------------------------------------
  // findAll()
  // Returns all active products (product_status = 'active')
  // Normal picking screens should only ever show active products
  // -----------------------------------------------------------
  async findAll() {
    const query = `
      SELECT
        p.product_id,
        p.product_name,
        p.product_type,
        p.product_size,
        p.product_weight,
        p.product_status,
        p.storage_rate,
        p.description,
        b.branch_name
      FROM product p
      JOIN branch b ON p.branch_id = b.branch_id
      WHERE p.product_status = 'active'
      ORDER BY p.product_name ASC
    `;
    const result = await pool.query(query);
    return result.rows;
  }

  // -----------------------------------------------------------
  // findById(id)
  // Returns a single product by product_id
  // Returns null if not found
  // -----------------------------------------------------------
  async findById(id) {
    const query = `
      SELECT
        p.product_id,
        p.product_name,
        p.product_type,
        p.product_size,
        p.product_weight,
        p.product_status,
        p.storage_rate,
        p.description,
        p.notes,
        p.created_at,
        p.updated_at,
        b.branch_name
      FROM product p
      JOIN branch b ON p.branch_id = b.branch_id
      WHERE p.product_id = $1
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  }

  // -----------------------------------------------------------
  // create(data)
  // Inserts a new product record
  // Returns the newly created product row
  // -----------------------------------------------------------
  async create(data) {
    const {
      branch_id,
      created_by,
      product_name,
      product_type,
      product_size,
      product_weight,
      product_height,
      product_width,
      description,
      storage_rate,
      notes
    } = data;

    const query = `
      INSERT INTO product (
        branch_id, created_by, updated_by,
        product_name, product_type, product_size,
        product_weight, product_height, product_width,
        description, storage_rate, notes,
        product_status, created_at, updated_at
      ) VALUES (
        $1, $2, $2,
        $3, $4, $5,
        $6, $7, $8,
        $9, $10, $11,
        'active', NOW(), NOW()
      )
      RETURNING *
    `;

    const values = [
      branch_id, created_by,
      product_name, product_type, product_size,
      product_weight, product_height, product_width,
      description, storage_rate, notes
    ];

    const result = await pool.query(query, values);
    return result.rows[0];
  }
}

module.exports = ProductRepository;

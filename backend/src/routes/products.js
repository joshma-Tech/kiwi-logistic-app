// =============================================================
// routes/products.js — Express routes for /api/products
// Routes call ProductRepository — no SQL lives here
// =============================================================

const express = require('express');
const router = express.Router();
const ProductRepository = require('../repositories/ProductRepository');

const productRepo = new ProductRepository();

// GET /api/products — return all active products
router.get('/', async (req, res) => {
  try {
    const products = await productRepo.findAll();
    res.json(products);
  } catch (err) {
    console.error('GET /api/products error:', err.message);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// GET /api/products/:id — return one product by ID
router.get('/:id', async (req, res) => {
  try {
    const product = await productRepo.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (err) {
    console.error('GET /api/products/:id error:', err.message);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

module.exports = router;

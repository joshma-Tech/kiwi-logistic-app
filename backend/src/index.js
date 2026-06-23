// =============================================================
// index.js — Express server entry point
// This is the file Node.js runs to start the backend
// =============================================================

const express = require('express');
const cors = require('cors');

const productRoutes = require('./routes/products');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());              // Allow requests from the React frontend
app.use(express.json());      // Parse incoming JSON request bodies

// Routes
app.use('/api/products', productRoutes);

// Health check — useful for Docker and debugging
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'kiwi-logistic-backend' });
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Kiwi-Logistic backend running on port ${PORT}`);
});

// controllers/productController.js
const pool = require('../config/db');

// GET /api/products
exports.getProducts = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM products');
    res.json(result.rows);
  } catch (err) {
    console.error('Database error (getProducts):', err.message);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
};

// POST /api/products
exports.addProduct = async (req, res) => {
  const { name, price, description, image } = req.body;

  if (!name || !price) {
    return res.status(400).json({ error: 'Name and price are required' });
  }

  try {
    const newProduct = await pool.query(
      'INSERT INTO products (name, price, description, image) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, price, description || '', image || '']
    );

    res.status(201).json(newProduct.rows[0]);
  } catch (err) {
    console.error('Database error (addProduct):', err.message);
    res.status(500).json({ error: 'Failed to add product' });
  }
};


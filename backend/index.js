const express = require('express');
require('dotenv').config();
const pool = require('./db');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.send('API running'));

app.get('/products', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM products');
  res.json(rows);
});

app.post('/products', async (req, res) => {
  const { product_code, name, description, quantity_available } = req.body || {};
  try {
    const [result] = await pool.query(
      'INSERT INTO products (product_code,name,description,quantity_available) VALUES (?,?,?,?)',
      [product_code, name, description || null, quantity_available || 0]
    );
    const [row] = await pool.query('SELECT * FROM products WHERE product_id=?', [result.insertId]);
    return res.status(201).json(row[0]);
  } catch (err) {
    if (err && err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Product code already exists' });
    }
    console.error(err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log('Server on', PORT));

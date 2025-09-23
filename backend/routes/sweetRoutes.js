const express = require('express');
const router = express.Router();

// In-memory sample data (no DB) for simplicity
let sweets = [
  { id: 1, name: 'Gulab Jamun', price: 40 },
  { id: 2, name: 'Rasgulla', price: 30 }
];

// GET /api/sweets  -> list all sweets
router.get('/', (req, res) => {
  res.json(sweets);
});

// POST /api/sweets -> add a sweet { name, price }
router.post('/', (req, res) => {
  const { name, price } = req.body;
  if (!name || price == null) return res.status(400).json({ error: 'name and price are required' });

  const id = sweets.length ? sweets[sweets.length - 1].id + 1 : 1;
  const newSweet = { id, name, price: Number(price) };
  sweets.push(newSweet);
  res.status(201).json(newSweet);
});

module.exports = router;

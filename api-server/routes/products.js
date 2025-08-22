const express = require('express');
const router = express.Router();

const products = [
  { id: 1, name: 'Laptop Pro', description: 'High-performance laptop for professionals', price: 1299.99 },
  { id: 2, name: 'Wireless Headphones', description: 'Premium noise-canceling headphones', price: 299.99 },
  { id: 3, name: 'Smart Watch', description: 'Fitness and health tracking smartwatch', price: 399.99 },
  { id: 4, name: 'Gaming Mouse', description: 'Precision gaming mouse with RGB lighting', price: 79.99 },
  { id: 5, name: 'Mechanical Keyboard', description: 'Tactile mechanical keyboard for typing enthusiasts', price: 149.99 },
  { id: 6, name: 'USB-C Hub', description: 'Multi-port USB-C hub with HDMI and charging', price: 89.99 }
];

router.get('/', (req, res) => {
  res.json(products);
});

router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(product);
});

module.exports = router;
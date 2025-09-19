const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const validate = require('../middleware/validate');
const {
  updateProductSchema,
  patchProductSchema,
  createProductSchema
} = require('../validators/productSchema');

// GET /products
router.get('/', async (req, res) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// GET /products/:id
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// POST /products
router.post('/', validate(createProductSchema), async (req, res) => {
  try {
    const created = await Product.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create product' });
  }
});

// PUT /products/:id
router.put('/:id', validate(updateProductSchema), async (req, res) => {
  try {
    const updated = await Product.update(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: 'Product not found' });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update product' });
  }
});

// PATCH /products/:id
router.patch('/:id', validate(patchProductSchema), async (req, res) => {
  try {
    const updated = await Product.update(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: 'Product not found' });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update product' });
  }
});

// DELETE /products/:id
router.delete('/:id', async (req, res) => {
  try {
    await Product.delete(req.params.id);
    res.status(404).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

module.exports = router;
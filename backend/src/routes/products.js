import express from 'express';
import requireRole from '../middleware/requireRole.js';
const router = express.Router();

// List products
router.get('/', async (req, res) => {
  res.json({ data: [], message: 'List products (placeholder)' });
});

// Get product by id
router.get('/:id', async (req, res) => {
  res.json({ data: { id: req.params.id }, message: 'Get product (placeholder)' });
});

// Admin: create product
router.post('/', requireRole('admin'), async (req, res) => {
  // In real impl: validate payload, persist product
  res.status(201).json({ message: 'Create product (placeholder)', product: req.body });
});

// Admin: update product
router.put('/:id', requireRole('admin'), async (req, res) => {
  res.json({ message: 'Update product (placeholder)', id: req.params.id, updates: req.body });
});

// Admin: delete product
router.delete('/:id', requireRole('admin'), async (req, res) => {
  res.json({ message: 'Delete product (placeholder)', id: req.params.id });
});

export default router;

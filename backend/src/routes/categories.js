import express from 'express';
import requireRole from '../middleware/requireRole.js';
const router = express.Router();

router.get('/', async (req, res) => {
  res.json({ data: [], message: 'List categories (placeholder)' });
});

router.get('/:id', async (req, res) => {
  res.json({ data: { id: req.params.id }, message: 'Get category (placeholder)' });
});

// Admin: create category
router.post('/', requireRole('admin'), async (req, res) => {
  res.status(201).json({ message: 'Create category (placeholder)', category: req.body });
});

// Admin: update category
router.put('/:id', requireRole('admin'), async (req, res) => {
  res.json({ message: 'Update category (placeholder)', id: req.params.id, updates: req.body });
});

// Admin: delete category
router.delete('/:id', requireRole('admin'), async (req, res) => {
  res.json({ message: 'Delete category (placeholder)', id: req.params.id });
});

export default router;

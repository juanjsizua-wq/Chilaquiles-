import express from 'express';
const router = express.Router();

// Create or get cart (placeholder)
router.get('/', async (req, res) => {
  res.json({ data: { items: [] }, message: 'Get cart (placeholder)' });
});

router.post('/items', async (req, res) => {
  res.status(201).json({ message: 'Add item to cart (placeholder)', item: req.body });
});

router.delete('/items', async (req, res) => {
  res.json({ message: 'Clear cart (placeholder)' });
});

export default router;

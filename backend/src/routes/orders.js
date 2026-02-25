import express from 'express';
import { OrderSchema } from '../schemas/zod-schemas.js';
import { createOrder, handlePaymentWebhook } from '../services/orderService.js';
const router = express.Router();

// Create order
router.post('/', async (req, res) => {
  try {
    const parsed = OrderSchema.parse(req.body);
    const order = await createOrder(parsed);
    return res.status(201).json({ order });
  } catch (err) {
    return res.status(400).json({ error: 'invalid_payload', details: err.message });
  }
});

// Webhook endpoint for payment providers
router.post('/webhook', async (req, res) => {
  try {
    const event = req.body;
    const result = await handlePaymentWebhook(event);
    if (result.ok) return res.status(200).json({ received: true, idempotent: !!result.idempotent });
    return res.status(404).json({ error: result.error || 'not_found' });
  } catch (err) {
    console.error('webhook error', err);
    return res.status(500).json({ error: 'server_error' });
  }
});

export default router;

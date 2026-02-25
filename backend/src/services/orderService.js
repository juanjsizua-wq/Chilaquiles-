import { v4 as uuidv4 } from 'uuid';
import storage from '../storage.js';
import { initiatePayment } from '../adapters/payments/mockPaymentAdapter.js';
import { sendEmail } from '../adapters/email/mockEmailAdapter.js';

const processedWebhooks = new Set();

export async function createOrder(orderData) {
  const id = `order_${uuidv4()}`;
  const order = { id, status: 'created', createdAt: new Date().toISOString(), ...orderData };
  // persist order
  await storage.appendOrder(order);

  // initiate payment via adapter (mock)
  const payment = await initiatePayment(order);

  // attach payment meta and update storage
  order.payment = { provider: payment.provider, paymentId: payment.paymentId, status: payment.status };
  await storage.writeOrders((await storage.readOrders()).map(o => (o.id === order.id ? order : o)));

  // send confirmation email (order.created)
  try {
    await sendEmail('order.created', order.userEmail || 'guest@example.com', { orderId: order.id });
  } catch (err) {
    // log but continue
    console.error('sendEmail failed', err);
  }

  return order;
}

export async function handlePaymentWebhook(event) {
  // event expected: { paymentId, orderId, status, id: webhookEventId }
  const webhookId = event.id || `${event.paymentId}:${event.orderId}:${event.status}`;
  if (processedWebhooks.has(webhookId)) {
    return { ok: true, idempotent: true };
  }

  processedWebhooks.add(webhookId);

  const orders = await storage.readOrders();
  const order = orders.find(o => o.id === event.orderId || (o.payment && o.payment.paymentId === event.paymentId));
  if (!order) return { ok: false, error: 'order_not_found' };

  // update status based on event
  if (event.status === 'paid') {
    order.status = 'paid';
  } else if (event.status === 'failed') {
    order.status = 'payment_failed';
  }

  order.updatedAt = new Date().toISOString();
  await storage.writeOrders(orders.map(o => (o.id === order.id ? order : o)));

  // send email for payment result
  try {
    if (order.status === 'paid') {
      await sendEmail('order.paid', order.userEmail || 'guest@example.com', { orderId: order.id });
    } else if (order.status === 'payment_failed') {
      await sendEmail('order.failed', order.userEmail || 'guest@example.com', { orderId: order.id });
    }
  } catch (err) {
    console.error('sendEmail failed', err);
  }

  return { ok: true };
}


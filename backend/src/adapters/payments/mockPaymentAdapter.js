export async function initiatePayment(order) {
  // Simulate redirect to payment provider / sandbox
  return { provider: 'mock', paymentId: 'pay_123', status: 'pending' };
}

export async function verifyWebhookSignature(headers, body) {
  // In real impl: verify provider signature
  return true;
}

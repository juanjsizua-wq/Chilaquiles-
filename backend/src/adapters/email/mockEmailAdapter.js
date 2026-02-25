export async function sendEmail(templateId, to, payload) {
  // Simulate sending email in sandbox
  console.log(`sendEmail(${templateId}) -> ${to}`);
  return { ok: true, id: 'email_123' };
}

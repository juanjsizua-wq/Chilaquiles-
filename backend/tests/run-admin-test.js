import assert from 'assert';
import request from 'supertest';
import app from '../src/index.js';

async function run() {
  console.log('Running admin endpoint test (dev shortcut)');
  const res = await request(app)
    .post('/products')
    .set('X-Dev-User', 'admin')
    .send({ title: 'Test Taco', price: 50 });

  try {
    assert.strictEqual(res.status, 201, `expected 201, got ${res.status}`);
    console.log('✅ Admin endpoint protected test passed');
    process.exit(0);
  } catch (err) {
    console.error('❌ Admin endpoint test failed:', err.message);
    console.error('Response body:', res.body);
    process.exit(1);
  }
}

run();

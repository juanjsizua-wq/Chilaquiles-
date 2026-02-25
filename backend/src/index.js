import express from 'express';
import bodyParser from 'body-parser';
import productsRouter from './routes/products.js';
import categoriesRouter from './routes/categories.js';
import cartRouter from './routes/cart.js';
import ordersRouter from './routes/orders.js';
import requestId from './middleware/requestId.js';
import jwtAuth from './middleware/jwtAuth.js';
import { port } from './config.js';

const app = express();
app.use(bodyParser.json());
app.use(requestId);
app.use(jwtAuth);

app.use('/products', productsRouter);
app.use('/categories', categoriesRouter);
app.use('/cart', cartRouter);
app.use('/orders', ordersRouter);

app.get('/', (req, res) => res.json({ status: 'ok', service: 'chilaquiles-backend' }));

// Only start listening when not in test mode. Tests should import `app` directly.
if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

export default app;

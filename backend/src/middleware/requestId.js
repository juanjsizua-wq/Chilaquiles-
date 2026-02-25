import { randomUUID } from 'crypto';

export default function requestId(req, res, next) {
  const id = req.headers['x-request-id'] || randomUUID();
  res.setHeader('X-Request-Id', id);
  req.requestId = id;
  next();
}

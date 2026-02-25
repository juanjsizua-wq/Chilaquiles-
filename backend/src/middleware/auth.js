export default function authMiddleware(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) {
    req.user = null;
    return next();
  }
  // placeholder: parse Bearer token and set req.user
  const token = auth.replace(/^Bearer\s+/i, '');
  req.user = { id: 'user_anon', token };
  return next();
}

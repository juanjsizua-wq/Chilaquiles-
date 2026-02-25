export default function requireRole(role) {
  return function (req, res, next) {
    const user = req.user;
    if (!user) return res.status(401).json({ error: 'unauthenticated' });

    // Accept either a 'role' string claim or an array 'roles'
    const userRole = user.role || user.roles || user['https://hasura.io/jwt/claims']?.role;
    if (!userRole) return res.status(403).json({ error: 'forbidden' });

    if (Array.isArray(userRole)) {
      if (!userRole.includes(role)) return res.status(403).json({ error: 'forbidden' });
    } else {
      if (userRole !== role) return res.status(403).json({ error: 'forbidden' });
    }

    return next();
  };
}

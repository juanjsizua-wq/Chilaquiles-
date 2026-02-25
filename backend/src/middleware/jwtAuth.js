import { createRemoteJWKSet, jwtVerify } from 'jose';

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '';
let JWKS;
if (SUPABASE_URL) {
  try {
    const jwksUrl = new URL('/.well-known/jwks.json', SUPABASE_URL).toString();
    JWKS = createRemoteJWKSet(new URL(jwksUrl));
  } catch (err) {
    console.warn('Invalid SUPABASE_URL for JWKS:', err.message);
  }
}

export default async function jwtAuth(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) {
    // Dev shortcut: allow injecting a dev user when not in production
    if (process.env.NODE_ENV !== 'production') {
      const devUser = req.headers['x-dev-user'];
      const devRoles = req.headers['x-dev-roles'];
      if (devUser) {
        req.user = { id: `dev:${devUser}`, email: `${devUser}@example.com`, role: devUser };
        if (devRoles) {
          req.user.roles = devRoles.split(',').map(s => s.trim());
        }
        return next();
      }
    }
    req.user = null;
    return next();
  }

  const token = auth.replace(/^Bearer\s+/i, '');
  if (!JWKS) {
    // JWKS not configured — skip verification but attach raw token
    req.user = { __unverified: true, token };
    return next();
  }

  try {
    const { payload } = await jwtVerify(token, JWKS, {
      issuer: SUPABASE_URL,
      // audience can be optionally validated via SUPABASE_AUD
      audience: process.env.SUPABASE_AUD || undefined
    });
    req.user = payload;
  } catch (err) {
    // verification failed — treat as anonymous but log
    console.warn('JWT verification failed:', err.message);
    req.user = null;
  }
  return next();
}

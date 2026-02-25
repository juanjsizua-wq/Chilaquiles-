# Chilaquiles Backend (scaffold)

Quickstart:

1. Copy `.env.example` to `.env` and fill values.
2. Install dependencies: `npm install`.
3. Run in dev: `npm run dev`.

This is a minimal scaffold created by the implementation plan generator.

## Development auth shortcuts

For local development there is a dev shortcut to simulate authenticated users without configuring Supabase. When `NODE_ENV` is not `production` you can add headers to simulate a user and roles:

- `X-Dev-User: admin` — creates `req.user` with `role: 'admin'`.
- `X-Dev-Roles: admin,editor` — sets `req.user.roles` to an array.

Example (simulate admin creating a product):

```bash
curl -X POST http://localhost:3000/products \
	-H "Content-Type: application/json" \
	-H "X-Dev-User: admin" \
	-d '{"title":"Taco al pastor","price":89}'
```

## JWT & Supabase (real tokens)

To verify real JWTs issued by Supabase, set `SUPABASE_URL` in your `.env` (the middleware reads the JWKS at `${SUPABASE_URL}/.well-known/jwks.json`). The middleware will verify signature, issuer and optionally audience.

How to obtain a test JWT from Supabase (quick guide):

1. In Supabase dashboard create a test user in Auth (email/password).
2. Use Supabase client or REST endpoint to sign in and receive an `access_token` (JWT). Example using `curl`:

```bash
curl -X POST "https://<your-project>.supabase.co/auth/v1/token?grant_type=password" \
	-H "Content-Type: application/json" \
	-d '{"email":"dev@example.com","password":"secret"}'
```

3. Use the returned `access_token` in requests:

```bash
curl http://localhost:3000/products -H "Authorization: Bearer <access_token>"
```

Note: In CI or staging, configure `SUPABASE_AUD` if you want audience validation.

## Notes

- The dev shortcut is only active when `NODE_ENV !== 'production'`. Remove or disable for public staging/production environments.
- Do not commit real secrets; use `.env` and secret managers in CI.

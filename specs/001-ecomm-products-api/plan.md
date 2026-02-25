```markdown
# Implementation Plan: 001-ecomm-products-api

**Branch**: `001-ecomm-products-api` | **Date**: 2026-02-24 | **Spec**: [spec.md](specs/001-ecomm-products-api/spec.md)

## Summary

Entregar una API backend mínima para catálogo, carrito y pedidos que soporte el flujo de compra (P1) y permita administración de catálogo (P2). Prioridad: completar Foundation (auth, config, OpenAPI, schemas) y luego implementar User Story 1 (checkout completo con sandbox payments y emails).

## Technical Context

**Language/Version (suggested)**: Node.js (ES2023) - SUGERIDO
**Primary Dependencies (examples)**: Express.js (routing), OpenAPI generator, Zod (validation), Supabase (auth/DB), SDK/payments adapter, Resend (email)  
**Storage**: Postgres (via Supabase)  
**Testing**: Contract tests (OpenAPI + schema validation), integration tests (checkout flow), unit tests for adapters  
**Target Platform**: Linux server / Node runtime  
**Project Type**: Backend API (single project)  
**Performance Goals (guideline)**: Responder 95% de P99 requests en <1s en staging bajo carga razonable; optimizar después de MVP.  

## Constitution Check

- API responses: JSON (OpenAPI generated) — plan incluye generación automática del spec y hosting de Swagger UI en `/docs` durante desarrollo.
- Auth: JWT verification middleware — plan incluye un adaptor para delegado de identidad y ejemplos en `auth/`.
- Validation: esquemas Zod en `src/schemas/` y pruebas contract que los consuman.
- Config: añadir `env.example` y documentación de variables requeridas (`SUPABASE_URL`, `SUPABASE_KEY`, `RESEND_API_KEY`, `PAYMENT_*`).
- Integraciones: adaptadores desacoplados en `src/adapters/` para pagos y email con pruebas en sandbox y simulación de webhooks.

## Project Structure

backend/
├── src/
│   ├── routes/
│   │   ├── products.js
│   │   ├── categories.js
│   │   ├── cart.js
│   │   └── orders.js
│   ├── services/
│   │   ├── productService.js
│   │   └── orderService.js
│   ├── adapters/
│   │   ├── payments/
│   │   └── email/
│   ├── schemas/
│   │   └── zod-schemas.js
│   └── index.js
├── openapi.yaml (generated)
└── README.md

## Complexity Tracking

No constitution violations identified. Key complexity: idempotent payment processing and webhook handling — justified as required for safe payments.

## Implementation Strategy

1. Phase 1: Setup — scaffold project, `env.example`, CI skeleton, linter, formatting.
2. Phase 2: Foundational — auth middleware (JWT validation), Zod schemas, OpenAPI generation, adapters skeleton (payments/email), logging/metrics basics.
3. Phase 3: User Story 1 (P1) — implement products read endpoints, cart persistence, create order flow, payment simulation via adapter, webhook handler, email sending flow; add contract + integration tests.
4. Phase 4: User Story 2 (P2) — admin CRUD for products/categories with auth and role checks.
5. Phase 5: Polish — CI validations (OpenAPI, secret scanning), docs, observability, additional tests.

## Deliverables (Phase 1→3)

- `backend/src/` scaffold with routes and services.
- `openapi.yaml` auto-generated skeleton and Swagger UI route.
- Zod schemas in `src/schemas/` and mapping to routes.
- `env.example` with required variables.
- CI pipeline step for contract tests and OpenAPI validation.
- Integration test that simulates checkout flow (including webhook).

## Acceptance Criteria for Plan

- Foundation complete: `env.example`, auth middleware, schemas, OpenAPI generation, adapters skeleton, CI steps.
- P1 implemented and verifiable via integration test that results in an `order.paid` state and email sent in sandbox.

## Notes

- Decisions about specific SDKs/libraries are documented in `spec.md` Assumptions and can change before implementation.

``` 

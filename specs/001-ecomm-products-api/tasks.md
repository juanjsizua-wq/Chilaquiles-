```markdown
---
description: "Task list for 001-ecomm-products-api"
---

# Tasks: 001-ecomm-products-api

**Input**: Design documents from `specs/001-ecomm-products-api/spec.md`

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Create project scaffold `backend/src/` and `backend/tests/`.
- [ ] T002 Initialize `package.json` and install dev deps (lint, formatter, test runner).
- [ ] T003 Add `env.example` at repository root with required variables: `SUPABASE_URL`, `SUPABASE_KEY`, `RESEND_API_KEY`, `PAYMENT_CLIENT_ID`, `PAYMENT_CLIENT_SECRET`.
- [ ] T004 Configure linting and formatting (`.eslintrc`, `.prettierrc`).

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infra that MUST be complete before user stories

- [ ] T005 [P] Implement authentication middleware `backend/src/middleware/auth.js` that validates JWTs and extracts roles/claims.
- [ ] T006 [P] Add Zod schemas in `backend/src/schemas/zod-schemas.js` and mapping utilities.
- [ ] T007 [P] Add OpenAPI generation: add `backend/openapi.yaml` generation task and expose Swagger UI at `/docs`.
- [ ] T008 [P] Create adapters skeleton: `backend/src/adapters/payments/*` and `backend/src/adapters/email/*` with sandbox mocks.
- [ ] T009 [P] Setup logging (structured JSON) and basic metrics; add request-id middleware in `backend/src/middleware/requestId.js`.
- [ ] T010 [P] Add `backend/src/config.js` to load env vars and validate presence (read from `env.example`).
- [ ] T011 [P] Add CI steps: lint, test, OpenAPI validation, secret scanning.

## Phase 3: User Story 1 - Checkout Flow (Priority: P1) 🎯 MVP

**Goal**: End-to-end purchase flow with sandbox payment and email confirmations

- [ ] T012 [P] Implement `GET /products` and `GET /products/:id` in `backend/src/routes/products.js`.
- [ ] T013 [P] Implement cart endpoints `backend/src/routes/cart.js` (create, update items, clear, get).
- [ ] T014 [P] Implement order creation endpoint `POST /orders` in `backend/src/routes/orders.js` that validates cart, creates order record, and initiates payment via payments adapter.
- [ ] T015 Handle payment webhooks in `backend/src/routes/webhooks.js` and ensure idempotent processing.
- [ ] T016 Implement email notifications via email adapter triggered on order events.
- [ ] T017 Add integration test: `backend/tests/integration/checkout.test.js` that simulates full flow (user, cart, order, webhook, emails).

## Phase 4: User Story 2 - Admin Catalog (Priority: P2)

- [ ] T018 Implement admin endpoints: `POST/PUT/DELETE /products`, `POST/PUT/DELETE /categories` in `backend/src/routes/` with auth checks.
- [ ] T019 Add unit tests for product/category services.

## Phase 5: Polish & Cross-Cutting Concerns

- [ ] T020 Documentation: update `specs/001-ecomm-products-api/quickstart.md` with run instructions and env var examples.
- [ ] T021 Security: run dependency vulnerability scan and add secret scanning to CI.
- [ ] T022 Add contract tests that validate OpenAPI vs implementation.

## Dependencies & Execution Order

- Setup → Foundational (blocks) → User Stories (P1 → P2) → Polish

## Notes

- Ensure `T003 env.example` contains no secrets; use secret manager in deploy.
- Payment adapter MUST support sandbox and idempotent webhook handling.

``` 

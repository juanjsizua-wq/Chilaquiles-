```markdown
# Requirements Quality Checklist: API de productos — Chilaquiles

**Purpose**: Validar la calidad, completitud y verificabilidad de los requisitos antes de implementación
**Created**: 2026-02-24
**Feature**: [spec.md](specs/001-ecomm-products-api/spec.md)

## Requirement Completeness

- [ ] CHK001 - ¿Están descritos explícitamente los endpoints CRUD para productos y categorías? [Completeness, Spec §FR-001, Spec §FR-002]
- [ ] CHK002 - ¿Está definido el modelo de `cart` y su persistencia para usuarios anónimos y autenticados? [Completeness, Spec §FR-003]
- [ ] CHK003 - ¿Están documentados los endpoints y el flujo para crear `order` desde `cart` (incluyendo webhook de pagos)? [Completeness, Spec §FR-004]

## Requirement Clarity

- [ ] CHK004 - ¿La definición de 'guest checkout' está clara y sus implicaciones operativas (recuperación de pedidos, incentivo de registro) están especificadas? [Clarity, Spec §Assumptions]
- [ ] CHK005 - ¿Las políticas de inventario (validación al checkout, sin backorders en v1) están expresadas de forma inequívoca? [Clarity, Spec §Edge Cases]

## Requirement Consistency

- [ ] CHK006 - ¿Los requisitos de autenticación y autorización son consistentes entre endpoints públicos y admin (p.ej. `FR-010` vs `Constitution`)? [Consistency, Spec §FR-010, Constitution]
- [ ] CHK007 - ¿Las referencias a proveedores (payments/email/auth) aparecen como "assumptions" y no como requisitos obligatorios, evitando contradicción entre FR y Assumptions? [Consistency, Spec §FR-004, Spec §Assumptions]

## Acceptance Criteria Quality (Measurability)

- [ ] CHK008 - ¿Los criterios de éxito son cuantificables y verificables (SC-001..SC-004) y ligables a pruebas automáticas? [Measurability, Spec §Success Criteria]

## Scenario Coverage

- [ ] CHK009 - ¿Se cubren los escenarios primarios (compra completa), alternos (pago fallido) y de excepción (webhook duplicado, stock insuficiente)? [Coverage, Spec §User Scenarios, Spec §Edge Cases]
- [ ] CHK010 - ¿Se han incluido requisitos de recuperación/reintento para flujos asíncronos (p.ej. pagos y webhooks)? [Coverage, Spec §FR-009]

## Edge Case Coverage

- [ ] CHK011 - ¿Existe una definición clara de comportamiento cuando un webhook de pago se recibe dos veces (idempotencia)? [Edge Case, Spec §FR-009]
- [ ] CHK012 - ¿Está definido el comportamiento cuando al checkout el stock ha cambiado entre creación de carrito y pago? [Edge Case, Spec §Edge Cases]

## Non-Functional Requirements

- [ ] CHK013 - ¿Están especificadas observabilidad y logging estructurado para requests y eventos críticos (request-id, métricas básicas)? [Non-Functional, Constitution]
- [ ] CHK014 - ¿Se han definido requisitos mínimos de seguridad para tokens JWT, gestión de secretos y CI gating? [Non-Functional, Constitution, Spec §FR-005]

## Dependencies & Assumptions

- [ ] CHK015 - ¿Están listadas y justificadas las dependencias externas (proveedor de identidad, proveedor de pagos y proveedor de email) y existen planes de pruebas en sandbox? [Dependencies, Spec §Assumptions]
- [ ] CHK016 - ¿`env.example` especifica claramente todas las variables necesarias y su propósito? [Dependencies, Spec §Constitution Check, Spec §Assumptions]

## Ambiguities & Conflicts

- [ ] CHK017 - ¿Hay términos vagos (p.ej. "rápido", "prominente") en la spec que requieran métricas concretas o ejemplos? [Ambiguity, Spec §Success Criteria]
- [ ] CHK018 - ¿Se identifican conflictos entre requisitos (p.ej. persistencia de carrito anónimo vs. contabilización de stock) y están resueltos o marcados para resolución? [Conflict, Spec §FR-003, Spec §Edge Cases]

---

Traceability: la mayoría de los items incluyen referencia a secciones del spec o a la constitución; añade referencias más precisas `[Spec §FR-XXX]` si se numeran secciones adicionales.

Cada item debe revisarse y marcarse `[x]` una vez que la especificación haya sido actualizada o confirmada en PR.

``` 

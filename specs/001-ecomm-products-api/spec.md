```markdown
# Feature Specification: API de productos — Chilaquiles (001-ecomm-products-api)

**Feature Branch**: `001-ecomm-products-api`  
**Created**: 2026-02-24  
**Status**: Draft  
**Input**: User description: "API de productos de venta de chilaquiles, tacos con endpoints para CRUDS para productos, categorias, carrito, pedidos, con end points para pago y autenticacion con JWT de Supabase(signin, signout,reset passwoard,). Emails de confirmacion para cada etapa con resend, validacion con Zod."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Comprar (Priority: P1)

Un cliente puede buscar productos, añadirlos al carrito, autenticar (o usar sesión persistente), pagar con PayPal y recibir confirmaciones por correo en cada etapa (orden recibida, procesada, enviada).

**Why this priority**: Flujo central de negocio — convierte visitantes en compradores.

**Independent Test**: Hacer una petición para crear un usuario, añadir un producto al carrito, crear pedido y simular pago en sandbox; verificar que el pedido queda con estado correcto y que se envia un email de confirmación.

**Acceptance Scenarios**:
1. **Given** catálogo con producto con stock, **When** cliente añade al carrito y completa pago, **Then** pedido creado con estado `paid` y email `order.confirmation` enviado.
2. **Given** pago fallido en sandbox, **When** cliente intenta pagar, **Then** pedido marcado `payment_failed` y email `order.failed` enviado.

---

### User Story 2 - Gestión de catálogo (Priority: P2)

Un administrador puede crear, leer, actualizar y eliminar (`CRUD`) productos y categorías mediante endpoints protegidos.

**Why this priority**: Necesario para mantener el catálogo; base operativa para P1.

**Independent Test**: Autenticar como admin y ejecutar CRUD sobre `products` y `categories`, verificar respuestas JSON y validación Zod.

**Acceptance Scenarios**:
1. **Given** admin autenticado, **When** crea un producto con payload válido, **Then** API responde `201` con objeto producto y validación Zod aplicada.

---

### User Story 3 - Historial y administración de pedidos (Priority: P3)

Clientes autenticados pueden listar sus pedidos; administradores pueden actualizar estados (p.ej. shipped) y disparar emails de notificación.

**Independent Test**: Autenticar y listar pedidos; admin cambia estado y se envía `order.shipped`.

**Acceptance Scenarios**:
1. **Given** cliente autenticado con pedidos, **When** solicita `GET /orders`, **Then** devuelve lista paginada de pedidos.

---

### Edge Cases

- Pago duplicado por reenvío de callback: asegurar idempotencia en procesamiento de notificaciones de PayPal.
- Carrito con productos con stock insuficiente al checkout: bloquear pago y notificar al cliente.
- Reset de contraseña: token expirado y reintentos.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: La API MUST exponer endpoints CRUD para `products`.
- **FR-002**: La API MUST exponer endpoints CRUD para `categories`.
- **FR-003**: La API MUST permitir gestión de `cart` (crear, actualizar ítems, limpiar) para clientes anónimos (persistencia en cookie/session) y autenticados (persistencia en BD).
- **FR-004**: La API MUST permitir creación de `order` desde `cart` y coordinar flujo de pago con un proveedor de pagos que soporte modo sandbox y webhooks.
- **FR-005**: La API MUST integrar autenticación basada en JWT; la lógica de autenticación puede delegarse a un proveedor de identidad.
- **FR-006**: La API MUST enviar emails de confirmación en etapas clave (`order.created`, `order.paid`, `order.shipped`, `order.failed`) usando un proveedor de correo transaccional.
- **FR-007**: Todo input recibido MUST validarse contra esquemas definidos y devolver errores JSON consistentes (code, message, details).
- **FR-008**: API pública MUST exponer especificación OpenAPI/Swagger y cumplir con la `Constitution Check` (ver abajo).
- **FR-009**: Las operaciones críticas (pagos, confirmaciones) MUST ser idempotentes y registradas en logs estructurados.

- **FR-010**: Admin endpoints MUST requerir JWT y rol/claim que autorice la acción.

-*Notas de claridad / decisiones tomadas*:
- **Guest checkout**: Se permite checkout como invitado, pero el flujo debe incentivar la creación de cuenta en la confirmación (incentivo opcional: descuento/registro rápido) para facilitar recuperación de pedidos y fidelización.
- **Inventory management**: Validación simple de stock al momento de checkout; si stock insuficiente, bloquear la compra y notificar al cliente. No se soportan backorders en la primera iteración.

### Key Entities

- **Product**: id, title, description, price, currency, categoryId, images[], stock
- **Category**: id, name, slug
- **Cart**: id, userId?, items[{productId, quantity, priceSnapshot}]
- **Order**: id, userId, items[], total, currency, status (created/paid/failed/shipped), paymentMeta
- **User**: id, email, name, roles
- **Payment**: provider, providerId, status, amount, currency, attemptMeta
- **EmailEvent**: eventType, recipient, templateId, payload, sentAt

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Un usuario puede completar checkout (incluyendo pago sandbox) en bajo 3 minutos desde el primer add-to-cart hasta confirmación (medible mediante pruebas de integración).
- **SC-002**: 100% de los endpoints públicos cuentan con especificación OpenAPI y la CI valida el spec en cada PR.
- **SC-003**: 95% de las solicitudes válidas pasan la validación Zod sin errores en pruebas contract.
- **SC-004**: Para pedidos sandbox exitosos, el email `order.confirmation` es entregado en menos de 30 segundos en entorno de staging.

## Constitution Check (required)

- Principios afectados: API-First, Seguridad, Zod validation, Documentación, Integraciones (PayPal, Resend).
- Mapeo a gates:
  - OpenAPI: Este spec requiere `GET/POST/PUT/DELETE` para `products`, `categories`, `cart`, `orders` y endpoints de auth; OpenAPI generado por la app.
  - JWT + Supabase: Endpoints admin y usuario autenticado usarán JWT emitidos por Supabase y verificación en middleware.
  - Zod: Todas las entradas descritas en los requisitos usados para generar validadores Zod.
  - env.example: El feature requiere variables para `SUPABASE_URL`, `SUPABASE_KEY` (no commit), `RESEND_API_KEY`, `PAYPAL_CLIENT_ID`, `PAYPAL_CLIENT_SECRET` (o sandbox equivalents).
  - Payments/Emails: Documentar adaptadores y pruebas sandbox en `plan.md`.

- Desviaciones: Ninguna planeada; si se decide exigir cuentas para checkout se documentará y se justificará.

## Assumptions

- Moneda por defecto será MXN. Plan: empezar con MXN y preparar roadmap/migración para multimoneda en una iteración posterior.
- Implementación sugerida (ejemplos): usar un web framework adecuado para Node.js (p.ej. Express.js); delegar identidad a un proveedor que emita JWT; usar una biblioteca de validación de esquemas; usar un proveedor de correo transaccional y un proveedor de pagos que soporte sandbox/webhooks. Estas elecciones son **sugerencias** y pueden ajustarse según la decisión del equipo.

## Testing & Validation

- Contract tests para endpoints públicos (products, categories, orders) que validen contra OpenAPI y validadores Zod.
- Integration test que simule flujo completo: crear usuario, añadir al carrito, crear orden, procesar webhook de PayPal, verificar estado final y emails enviados.
- Unit tests para adaptadores de PayPal y Resend y para validadores Zod.

## Next Steps

1. Confirmar aclaraciones listadas (guest checkout, inventory, currency multilocal).
2. Implementar plantilla OpenAPI inicial y generar Zod schemas.
3. Crear tareas en `tasks.md` siguiendo el template y marcar gates de la constitución.

``` 
# Feature Specification: [FEATURE NAME]

**Feature Branch**: `[###-feature-name]`  
**Created**: [DATE]  
**Status**: Draft  
**Input**: User description: "$ARGUMENTS"

## User Scenarios & Testing *(mandatory)*

<!--
  IMPORTANT: User stories should be PRIORITIZED as user journeys ordered by importance.
  Each user story/journey must be INDEPENDENTLY TESTABLE - meaning if you implement just ONE of them,
  you should still have a viable MVP (Minimum Viable Product) that delivers value.
  
  Assign priorities (P1, P2, P3, etc.) to each story, where P1 is the most critical.
  Think of each story as a standalone slice of functionality that can be:
  - Developed independently
  - Tested independently
  - Deployed independently
  - Demonstrated to users independently
-->

### User Story 1 - [Brief Title] (Priority: P1)

[Describe this user journey in plain language]

**Why this priority**: [Explain the value and why it has this priority level]

**Independent Test**: [Describe how this can be tested independently - e.g., "Can be fully tested by [specific action] and delivers [specific value]"]

**Acceptance Scenarios**:

1. **Given** [initial state], **When** [action], **Then** [expected outcome]
2. **Given** [initial state], **When** [action], **Then** [expected outcome]

---

### User Story 2 - [Brief Title] (Priority: P2)

[Describe this user journey in plain language]

**Why this priority**: [Explain the value and why it has this priority level]

**Independent Test**: [Describe how this can be tested independently]

**Acceptance Scenarios**:

1. **Given** [initial state], **When** [action], **Then** [expected outcome]

---

### User Story 3 - [Brief Title] (Priority: P3)

[Describe this user journey in plain language]

**Why this priority**: [Explain the value and why it has this priority level]

**Independent Test**: [Describe how this can be tested independently]

**Acceptance Scenarios**:

1. **Given** [initial state], **When** [action], **Then** [expected outcome]

---

[Add more user stories as needed, each with an assigned priority]

### Edge Cases

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right edge cases.
-->

- What happens when [boundary condition]?
- How does system handle [error scenario]?

## Requirements *(mandatory)*

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right functional requirements.
-->

### Functional Requirements

- **FR-001**: System MUST [specific capability, e.g., "allow users to create accounts"]
- **FR-002**: System MUST [specific capability, e.g., "validate email addresses"]  
- **FR-003**: Users MUST be able to [key interaction, e.g., "reset their password"]
- **FR-004**: System MUST [data requirement, e.g., "persist user preferences"]
- **FR-005**: System MUST [behavior, e.g., "log all security events"]

*Example of marking unclear requirements:*

- **FR-006**: System MUST authenticate users via [NEEDS CLARIFICATION: auth method not specified - email/password, SSO, OAuth?]
- **FR-007**: System MUST retain user data for [NEEDS CLARIFICATION: retention period not specified]

### Key Entities *(include if feature involves data)*

- **[Entity 1]**: [What it represents, key attributes without implementation]
- **[Entity 2]**: [What it represents, relationships to other entities]

## Success Criteria *(mandatory)*

<!--
  ACTION REQUIRED: Define measurable success criteria.
  These must be technology-agnostic and measurable.
-->

### Measurable Outcomes

- **SC-001**: [Measurable metric, e.g., "Users can complete account creation in under 2 minutes"]
- **SC-002**: [Measurable metric, e.g., "System handles 1000 concurrent users without degradation"]
- **SC-003**: [User satisfaction metric, e.g., "90% of users successfully complete primary task on first attempt"]
- **SC-004**: [Business metric, e.g., "Reduce support tickets related to [X] by 50%"]

## Constitution Check (required)

- List which core principles from the constitution this spec affects (e.g., API-First, Seguridad, Zod validation).
- Explain how functional requirements map to constitution gates (OpenAPI, JWT, env.example, zod schemas, payments/email adapters).
- Identify any deviations from the constitution and include a justification and migration plan.

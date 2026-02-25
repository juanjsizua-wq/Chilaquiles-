<!--
Sync Impact Report
- Version change: unknown -> 0.1.0
- Modified principles:
 	- PRINCIPLE_1_NAME -> API-First y JSON como contrato
 	- PRINCIPLE_2_NAME -> Seguridad por defecto
 	- PRINCIPLE_3_NAME -> Validación y Schemas (Zod)
 	- PRINCIPLE_4_NAME -> Documentación y Observabilidad
 	- PRINCIPLE_5_NAME -> Integraciones de Pagos y Mensajería
- Added sections: none (same structure, content filled)
- Removed sections: none
- Templates requiring review: ⚠ pending
	- .specify/templates/plan-template.md -> ⚠ pending (revisar "Constitution Check")
	- .specify/templates/spec-template.md -> ⚠ pending (alinear requisitos obligatorios)
	- .specify/templates/tasks-template.md -> ⚠ pending (asegurar tareas obligatorias por principio)
- Follow-up TODOs:
	- RATIFICATION_DATE: TODO(RATIFICATION_DATE): fecha de adopción original desconocida; definir.
-->

# Chilaquiles Constitution

## Core Principles

### API-First y JSON como contrato
Todas las interfaces públicas del proyecto MUST exponer APIs RESTful construidas con Express.js, retornando respuestas en formato JSON estructurado. Los endpoints MUST documentarse con OpenAPI/Swagger y cada contrato de entrada/salida MUST aparecer en `contracts/` cuando aplique.
Rationale: JSON como único formato de respuesta garantiza consistencia entre clientes; OpenAPI facilita clientes, validación y pruebas contractuales.

### Seguridad por defecto
La aplicación MUST usar autenticación basada en JWT para los endpoints protegidos y delegar persistencia/autenticación de usuarios a Supabase cuando sea apropiado. NO se deben commitear secretos. Los valores de configuración sensibles MUST residir en variables de entorno y el repositorio debe incluir `env.example` sin secretos reales.
Rationale: Seguridad por defecto reduce riesgo de fugas; la separación de secretos y código facilita rotación y cumplimiento.

### Validación y Schemas (Zod)
Todo input recibido por la API MUST validarse explícitamente usando `zod` y las rutas MUST transformar/normalizar los datos antes de la lógica de negocio. Los tipos zod usados en producción MUST tener documentación JSDoc y, cuando sea posible, generar o sincronizar con los tipos TypeScript usados por el proyecto.
Rationale: Validación centralizada evita errores silenciosos y facilita la generación de contratos y tests.

### Documentación y Observabilidad
Todas las funciones públicas MUST incluir JSDoc; la API MUST publicar especificación OpenAPI generada (Swagger UI) y los logs MUST ser estructurados (JSON) con correlación de request-id. Las respuestas de error MUST seguir un formato JSON consistente (code, message, details) y la aplicación MUST exponer métricas básicas (latencia, errores 4xx/5xx) para observabilidad.
Rationale: Documentación y observabilidad aceleran la depuración, onboardings y automatización de QA/monitoring.

### Integraciones de Pagos y Mensajería
Las integraciones externas (PayPal para pagos, Resend para emails) MUST implementarse con adaptadores desacoplados, soportar entornos de prueba/sandbox, y garantizar idempotencia en operaciones críticas (p.ej. cobros, confirmaciones). Los eventos externos MUST registrarse y reconfirmarse cuando corresponda.
Rationale: Aislar integraciones reduce el blast radius ante fallos y facilita pruebas e intercambio de proveedores.

## Restricciones Técnicas y Seguridad

- Stack principal: Node.js (ES6+), Express.js, Supabase (Postgres + Auth), JWT para tokens.
- Validación: `zod` para esquemas; tipos sincronizados con JSDoc/TypeScript cuando aplique.
- Documentación: OpenAPI/Swagger + JSDoc en funciones públicas.
- Respuestas: JSON en todas las APIs públicas; errores en formato consistente.
- Configuración: `env.example` en repo; variables reales en entorno/secret manager.
- Dependencias: Mantener dependencias actualizadas y aplicar escaneos de seguridad en CI.

## Desarrollo, Flujo y Quality Gates

- Práctica de desarrollo: PRs con pruebas y documentación; al menos una aprobación de mantenedor para cambios en APIs públicas o seguridad.
- Tests obligatorios: unitarios + contract tests para endpoints públicos; integración para flujos de pagos. Los tests de contrato MUST ejecutarse en CI antes de merge.
- CI gates: lint, type-check (si aplica), tests, OpenAPI validation, y escaneo de secretos.
- TDD recomendado: escribir tests antes de la implementación en cambios de comportamiento críticos.

## Governance

- Enmiendas: Cualquier cambio a esta constitución MUST presentarse como PR que describa la modificación, impacto y plan de migración. Se requiere la aprobación de al menos 2 mantenedores (o, si no hay 2, aprobación del responsable del repo).
- Versionado de la constitución: SemVer aplicado a gobernanza:
	- MAJOR: redefinición incompatible de principios o eliminación de secciones obligatorias.
	- MINOR: adición de nuevos principios o secciones materiales.
	- PATCH: aclaraciones, correcciones tipográficas o reescrituras no sustantivas.
- Proceso de revisión de cumplimiento: Antes de merge, los PRs que cambien APIs públicas o seguridad MUST incluir una sección "Constitution Check" que liste cómo satisface cada principio afectado.

**Version**: 0.1.0 | **Ratified**: TODO(RATIFICATION_DATE): definir fecha de adopción | **Last Amended**: 2026-02-24

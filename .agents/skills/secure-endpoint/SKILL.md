---
name: secure-endpoint
description: Guía y estándar de seguridad para desarrollo y revisión de endpoints web defensivos en repositorios JS/TS.
---

# Skill: Secure Endpoint

Esta skill define el checklist y procedimiento obligatorio para crear o revisar endpoints HTTP defensivos que reciban datos de usuarios, fuentes o audiencias en aplicaciones JavaScript / TypeScript.

## Principios Obligatorios

### 1. Validación por Schema e Input Sanitización
- Exigir **validación por schema** estricta para todos los objetos del payload recibido (`request.body`).
- Aplicar **sanitización de inputs** para prevenir ataques como Cross-Site Scripting (XSS), script injection o SQL Injection.
- Rechazar inmediatamente payloads maliciosos, cadenas vacías o tipos de datos inesperados respondiendo con código HTTP 400 (`Bad Request`).

### 2. Gestión Segura de Secretos
- Los secretos, tokens y credenciales deben provenir de **Secret Manager** o **secretos externos**.
- **Prohibido** incluir valores sensibles hardcodeados en el código fuente.
- **Prohibido** acceder a secretos directamente desde el código de la aplicación. Usa una capa de configuración abstraída o un proveedor de secretos.
- Asegurar que `.env` esté ignorado en `.gitignore` y que `.env.example` esté versionado únicamente con placeholders libres de secretos.

### 3. Headers de Seguridad Mínimos
Todo endpoint debe retornar explícitamente los headers de seguridad de navegador mínimos:
- `Content-Security-Policy` (`CSP`): `default-src 'none'`
- `X-Frame-Options`: `DENY`
- `Strict-Transport-Security` (`HSTS`): `max-age=31536000; includeSubDomains`

### 4. Logs Seguros sin PII ni Credenciales
- Prohibido registrar en logs datos personales identificables (**PII**) como texto de denuncias, dirección de correo, teléfono o datos de **contacto**.
- Prohibido registrar tokens, claves o **secretos** en la salida del logger.
- Registrar únicamente métricas anonimizadas o identificadores de eventos de sistema.

### 5. Pruebas Automatizadas y Test Adversarial
- Mantener pruebas unitarias para el flujo feliz y escenarios de error.
- Incluir obligatoriamente al menos un **test adversarial** con **payload malicioso** (por ejemplo, inyección de `<script>`, datos malformados o peticiones vacías) para verificar que el endpoint responda rechazando la solicitud con estado 400.

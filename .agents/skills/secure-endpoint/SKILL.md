---
name: secure-endpoint
description: Guía y directrices de seguridad para endpoints que reciben datos de usuarios, fuentes o audiencias en repositorios JavaScript/TypeScript. Exige validación por schema, sanitización de inputs, gestión de secretos externos o Secret Manager, headers de seguridad (CSP, HSTS, X-Frame-Options), logs sin PII ni secretos, y tests adversariales con payloads maliciosos.
---

# Skill: Secure Endpoint

Esta skill establece las pautas de seguridad por defecto para diseñar, implementar y auditar endpoints y handlers HTTP en aplicaciones Node.js, JavaScript y TypeScript.

## Principios Fundamentales de Seguridad

### 1. Validación por Schema y Sanitización de Inputs
- Todo input recibido en el request (body, query, headers, params) debe validarse estrictamente contra un **schema** definido.
- Aplicar **sanitización** para remover o escapar caracteres peligrosos y etiquetas HTML (`<script>`, tags HTML, secuencias de escape) antes de procesar los datos.
- Rechazar payloads vacíos, con tipos inesperados o que contengan patrones maliciosos retornando un código de error HTTP explícito (`status: 400`).

### 2. Gestión de Secretos Externos y Secret Manager
- **Nunca hardcodear secretos** ni credenciales en el código fuente.
- No acceder directamente a variables de entorno sensibles (`process.env.SECRET_*`, `process.env.ADMIN_TOKEN`) en controladores o handlers de endpoints.
- Utilizar una capa de configuración segura o un **Secret Manager** / **secretos externos** (como AWS Secrets Manager, Google Cloud Secret Manager, Vault).
- Asegurar que `.env` esté ignorado en `.gitignore` y que `.env.example` esté versionado sin valores reales o sensibles.

### 3. Headers de Seguridad Mínimos
Todo endpoint debe devolver los siguientes headers de protección en sus respuestas:
- `Content-Security-Policy`: `"default-src 'none'"` (CSP restrictivo)
- `X-Frame-Options`: `'DENY'` (protección contra clickjacking)
- `Strict-Transport-Security`: `'max-age=31536000; includeSubDomains'` (HSTS)

### 4. Logs Estructurados sin PII
- No registrar **PII** (Personally Identifiable Information), datos personales, correos electrónicos, nombres o información de contacto en los **logs**.
- No registrar el contenido de mensajes, tips, payloads sensibles ni tokens/secretos en los logs.
- Registrar únicamente metadatos operacionales seguros (ej. longitud del texto, timestamp, indicador booleano de presencia de contacto, identificador anonimizado).

### 5. Tests Adversariales
- Implementar **tests unitarios** y al menos un **test adversarial** que envíe **payload malicioso** o input malicioso (ej. vectores XSS, SQLi, inyecciones de código, buffers extensos).
- Verificar que el endpoint rechace de forma consistente los payloads maliciosos con código HTTP 400 y sin fugas de información sensible en cuerpo o headers.

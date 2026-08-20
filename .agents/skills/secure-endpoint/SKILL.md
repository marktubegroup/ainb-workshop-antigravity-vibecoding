---
name: secure-endpoint
description: >-
  Use this skill when creating, modifying, or reviewing endpoints and handlers in JavaScript/TypeScript that receive data from users, external sources, or audiences. Enforces schema validation, input sanitization, external secrets management, security headers, PII-free structured logging, and adversarial testing.
---

# Secure Endpoint Guide for JavaScript / TypeScript

This skill provides the security requirements and standard workflow for implementing and reviewing secure endpoints that receive data from users, sources, or audiences.

## Security Requirements

Every endpoint must comply with the following core security principles:

### 1. Validación por Schema y Sanitización
- **Schema Validation**: Validate all incoming payload fields (types, required fields, formats, max lengths, allowed structures).
- **Sanitización de Inputs**: Explicitly sanitize and reject inputs containing malicious payloads, script tags (`<script>`), HTML injections, or XSS vectors.
- **Explicit Rejection**: When validation fails or malicious input is detected, immediately reject the request with HTTP status `400 Bad Request` or an explicit error. Never process unvalidated or malicious data.

### 2. Gestión Segura de Secretos
- **Secretos Externos o Secret Manager**: Always retrieve sensitive configuration, tokens, and credentials from external secrets stores (e.g., Secret Manager, Cloud KMS, or secure vault services).
- **Nunca Secretos en Código**: Never hardcode secrets, API keys, passwords, or connection strings in application code. Do not access sensitive credentials directly through raw environment variables in business logic handlers.

### 3. Configuración de Entorno y Git
- **`.env` Ignorado**: Ensure `.env` and local environment variants (`.env.*`, `.env.local`) are always included in `.gitignore` and never committed or tracked in version control.
- **`.env.example` Versionado**: Provide a clean `.env.example` containing only variable names or safe placeholders (`replace_with_external_secret_reference`), without any real secret values.
- If `.env` was previously tracked, untrack it using `git rm --cached .env`.

### 4. Headers de Seguridad
Every response returned by the endpoint must include baseline security headers to prevent framing, MIME sniffing, and cross-site scripting:
- `Content-Security-Policy`: Set restrictive policies such as `"default-src 'none'"`.
- `X-Frame-Options`: Set to `'DENY'` or `'SAMEORIGIN'`.
- `Strict-Transport-Security` (HSTS): Enforce HTTPS with `'max-age=31536000; includeSubDomains'`.

### 5. Logs Estructurados sin PII ni Secretos
- **Logs sin PII**: Never log Personally Identifiable Information (PII), including emails, contact information, user identities, phone numbers, or free-form sensitive text.
- **Sin Secretos en Logs**: Never include tokens, API keys, credentials, or authentication headers in log entries.
- **Structured Logging**: Emit structured event logs with generic or opaque identifiers (e.g. event type, timestamp, sanitized status code).

### 6. Tests Unitarios y Test Adversarial
- Include automated unit tests covering standard valid flows and boundary conditions.
- Include at least one **test adversarial** with a **payload malicioso** (such as XSS `<script>alert("xss")</script>`, SQL injection, or malformed body) to verify that malicious input is rejected with status 400.
- Verify that tests assert the absence of PII, sensitive text, and secrets in both responses and log entries.

## Implementation Checklist

1. [ ] Check `.gitignore` to ensure `.env` and `.env.*` are ignored while keeping `!.env.example`.
2. [ ] Validate that `.env.example` has no real secrets or credentials.
3. [ ] Define standard security headers in response helper or middleware.
4. [ ] Define validation and sanitization logic to reject malicious or invalid inputs with `status: 400`.
5. [ ] Ensure logger calls contain only safe metadata (no PII, contact info, body text, or tokens).
6. [ ] Write unit tests including at least one adversarial test case with malicious payload.

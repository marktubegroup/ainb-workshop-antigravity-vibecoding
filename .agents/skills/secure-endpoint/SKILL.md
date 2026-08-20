---
name: secure-endpoint
description: Guía y directrices para crear y revisar endpoints web seguros en JavaScript/TypeScript que reciban datos de usuarios, fuentes o audiencias con seguridad por defecto.
---

# Secure Endpoint Skill

Esta skill define las directrices y estándares obligatorios para la creación, auditoría y refactorización de endpoints web en JavaScript/TypeScript que procesen entradas de usuarios, denuncias, formularios de contacto o datos de audiencias.

## Principios y Requisitos Obligatorios

### 1. Validación por Schema y Sanitización de Inputs
- **Validación por schema:** Toda solicitud entrante debe ser validada contra un esquema estricto (tipos, longitud mínima/máxima, campos permitidos).
- **Sanitización de inputs:** Rechazar o sanitizar cualquier entrada que contenga caracteres peligrosos, etiquetas HTML, scripts (`<script>`, eventos en línea o URLs `javascript:`).
- **Rechazo explícito:** Si los datos no cumplen con el schema o contienen contenido malicioso, responder inmediatamente con un código HTTP `400 Bad Request` y un mensaje de error genérico que no filtre detalles internos.

### 2. Gestión de Secretos y Configuración Segura
- **Secretos externos o Secret Manager:** Nunca incluir secretos, tokens ni contraseñas hardcodeadas en el código fuente.
- **Acceso indirecto:** No acceder directamente a variables de entorno sensibles (como `process.env.SECRET_*` o `process.env.ADMIN_*`) en la lógica del handler del endpoint; utilizar un servicio de configuración o Secret Manager externo.
- **Variables de entorno:**
  - El archivo `.env` debe estar ignorado en `.gitignore` y no debe versionarse en Git.
  - Se debe mantener y versionar un archivo `.env.example` con placeholders seguros sin valores reales.

### 3. Headers de Seguridad HTTP
Todo endpoint debe devolver las cabeceras HTTP de seguridad recomendadas por defecto:
- `Content-Security-Policy`: Definir políticas restrictivas (por ejemplo, `default-src 'none'`).
- `X-Frame-Options`: Prevenir ataques de clickjacking (por ejemplo, `DENY`).
- `Strict-Transport-Security` (HSTS): Forzar conexiones HTTPS seguras (`max-age=31536000; includeSubDomains`).

### 4. Logs Estructurados sin PII ni Secretos
- **Logs sin PII:** Nunca registrar información de identificación personal (PII), direcciones de correo, números de contacto ni el texto sensible de los tips o denuncias anónimas.
- **Sin tokens ni credenciales:** Prohibido registrar tokens de administración, API keys o cualquier secreto en los logs.
- Utilizar identificadores opacos (UUID / tracking ID) o eventos estructurados genéricos (ej. `logger.info('tip received', { id, timestamp })`).

### 5. Respuesta Segura al Cliente
- No reflejar en el cuerpo de la respuesta (`response.body`) datos sensibles, PII de contacto, el texto completo recibido ni claves o tokens del sistema.
- Retornar únicamente un estado de éxito (`{ ok: true }`) y opcionalmente un identificador de seguimiento opaco.

### 6. Pruebas Unitarias y Test Adversarial
- Implementar pruebas unitarias completas para los flujos válidos.
- Incluir obligatoriamente al menos un **test adversarial** con payloads maliciosos (ataques XSS, inyección de scripts, entradas vacías o malformadas) para garantizar que el endpoint los rechace adecuadamente.

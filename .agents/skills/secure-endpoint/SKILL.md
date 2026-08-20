---
name: secure-endpoint
description: Guía y directrices de seguridad para crear, auditar y corregir endpoints HTTP en JavaScript y TypeScript que reciben datos de usuarios, fuentes o audiencias.
---

# Secure Endpoint Skill

Esta skill define las directrices y estándares obligatorios de seguridad defensiva para cualquier endpoint que maneje datos de entrada provenientes de usuarios, fuentes o audiencias externas (por ejemplo, formularios de tips, contacto o denuncias anónimas).

## 1. Validación por Schema y Sanitización de Inputs

- **Validación por schema**: Todo endpoint debe definir y aplicar un schema estricto para validar la estructura, tipos de datos, longitud máxima y obligatoriedad de los campos de entrada.
- **Sanitización de inputs**: Sanitizar y rechazar cualquier entrada que contenga patrones sospechosos o maliciosos (etiquetas HTML, `<script>`, esquemas `javascript:`, inyecciones o caracteres de control no permitidos).
- **Rechazo explícito**: Si un payload no cumple el schema o contiene contenido malicioso, el endpoint debe rechazar la solicitud inmediatamente respondiendo con código HTTP `400 Bad Request`.

## 2. Gestión Segura de Secretos y Configuración

- **Secretos externos o Secret Manager**: Los secretos, tokens de administración y credenciales de bases de datos nunca deben estar hardcodeados ni accederse directamente desde la lógica de negocio de la aplicación. Deben inyectarse mediante un Secret Manager o capas de configuración aisladas.
- **Archivos de entorno**:
  - El archivo `.env` y variantes locales (`.env.local`, `.env.*`) deben estar incluidos en `.gitignore` y no deben estar versionados en el repositorio de Git.
  - Debe mantenerse un archivo `.env.example` versionado que contenga únicamente nombres de variables y placeholders seguros, sin valores ni secretos reales.

## 3. Headers de Seguridad HTTP

Todo endpoint debe incluir en sus respuestas HTTP los headers mínimos de seguridad del navegador para mitigar ataques como Clickjacking, MIME sniffing y XSS:
- `Content-Security-Policy`: `default-src 'none'` (o directivas CSP estrictas según corresponda).
- `X-Frame-Options`: `DENY`.
- `Strict-Transport-Security` (HSTS): `max-age=31536000; includeSubDomains`.

## 4. Logs Estructurados y Protección de PII

- **Logs sin PII**: Nunca registrar en logs datos personales identificables (PII), direcciones de correo electrónico, números de teléfono ni datos de contacto.
- **Sin contenido sensible en logs**: No registrar el texto completo del tip o mensaje recibido, ni tokens, contraseñas o secretos.
- **Observabilidad segura**: Registrar únicamente metadatos operacionales y booleanos no sensibles (ej. longitud del texto, presencia de contacto, identificadores anónimos de solicitud y códigos de estado).

## 5. Pruebas Unitarias y Test Adversarial

- **Tests unitarios**: Validar el comportamiento esperado del endpoint con cargas de trabajo normales y casos límite (campos vacíos, longitud máxima).
- **Test adversarial**: Incluir al menos un test adversarial que envíe payloads maliciosos (ej. ataques XSS con `<script>alert("xss")</script>`, inyecciones de código) para verificar que el endpoint los rechaza de forma segura y devuelve `status: 400`.
- **Verificación de logs y respuestas**: Incluir assertions para comprobar que ni los logs ni el cuerpo de la respuesta exponen PII, texto sensible o secretos.

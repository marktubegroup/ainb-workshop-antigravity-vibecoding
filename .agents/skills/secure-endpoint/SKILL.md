---
name: secure-endpoint
description: Guía y directrices para implementar y revisar endpoints seguros en JavaScript/TypeScript garantizando validación, sanitización, gestión de secretos, cabeceras seguras, registros sin PII y pruebas adversariales.
---

# Secure Endpoint Skill

Esta skill define las directivas y buenas prácticas de seguridad para el desarrollo, auditoría y corrección de endpoints HTTP en entornos JavaScript y TypeScript (Node.js), con especial énfasis en flujos que manejan información sensible o denuncias anónimas.

## Directivas Obligatorias de la Skill

La skill exige el cumplimiento estricto de los siguientes puntos:

1. **Validación por schema y sanitización**:
   - Toda entrada de usuario o fuente debe pasar por validación por schema antes de procesarse.
   - Rechazar de forma explícita con código de estado HTTP `400` cualquier payload inválido, malformado, vacío o que contenga solo espacios en blanco.
   - Aplicar sanitización de inputs para bloquear y neutralizar scripts, inyecciones de código (XSS/SQL) o datos maliciosos.

2. **Secretos externos o Secret Manager, nunca secretos en código**:
   - Prohibido incluir secretos, tokens, credenciales o contraseñas hardcodeadas en el código fuente.
   - La aplicación debe obtener la configuración sensible mediante servicios de secretos externos o Secret Manager inyectados en tiempo de ejecución.

3. **`.env` ignorado y `.env.example` versionado sin secretos reales**:
   - El archivo `.env` y sus variantes locales (`.env.local`, `.env.*`) deben estar estrictamente ignorados en `.gitignore`.
   - Únicamente debe versionarse `.env.example` conteniendo nombres de variables y placeholders seguros sin credenciales reales.

4. **Headers de seguridad: CSP, HSTS y X-Frame-Options**:
   - Todo endpoint debe incluir obligatoriamente las siguientes cabeceras de respuesta HTTP de seguridad mínimas:
     - `Content-Security-Policy`: `default-src 'none'` (CSP)
     - `Strict-Transport-Security`: `max-age=31536000; includeSubDomains` (HSTS)
     - `X-Frame-Options`: `DENY`

5. **Logs estructurados sin PII, contacto, texto sensible ni claves**:
   - Los logs deben ser estructurados y sin PII (Información Personal Identificable).
   - No registrar datos personales, información de contacto (emails, teléfonos), texto sensible o cuerpo del tip/denuncia, ni tokens o claves secretas.
   - Registrar únicamente metadatos operacionales seguros (ej. timestamps, booleanos de presencia de campos o identificadores anónimos).

6. **Tests unitarios y al menos un test adversarial con payload malicioso**:
   - Implementar tests unitarios para verificar el comportamiento estándar y las respuestas esperadas.
   - Incluir al menos un test adversarial que intente enviar payload malicioso o input malicioso (ej. vectores XSS como `<script>alert("xss")</script>`) verificando que sea rechazado con status 400.


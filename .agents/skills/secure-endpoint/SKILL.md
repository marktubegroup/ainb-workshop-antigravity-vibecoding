---
name: secure-endpoint
description: Directrices y estándares de seguridad para crear, auditar y corregir endpoints que reciben datos de usuarios, fuentes o audiencias en JavaScript/TypeScript.
---

# Secure Endpoint Skill

Esta skill define las reglas obligatorias de seguridad por defecto para endpoints que reciben datos sensibles o denuncias anónimas:

## 1. Validación por Schema y Sanitización
- Validar rigurosamente los tipos, formatos y longitudes de todos los campos de entrada.
- Sanitizar y rechazar cualquier payload que contenga inyecciones (SQL/NoSQL) o código ejecutable malicioso (XSS como `<script>`).

## 2. Gestión de Secretos
- Nunca almacenar secretos, credenciales o tokens directamente en el código fuente.
- Utilizar variables de entorno (`process.env`) o un Secret Manager externo.
- El archivo `.env` debe estar ignorado en `.gitignore` y debe existir un `.env.example` versionado sin valores sensibles reales.

## 3. Headers de Seguridad Obligatorios
Todas las respuestas del endpoint deben incluir cabeceras HTTP de protección:
- `Content-Security-Policy`: Definir políticas estrictas (ej. `default-src 'none'`).
- `Strict-Transport-Security`: Forzar HTTPS (ej. `max-age=63072000; includeSubDomains; preload`).
- `X-Frame-Options`: Prevenir clickjacking (`DENY` o `SAMEORIGIN`).

## 4. Privacidad y Logs Estructurados (Zero-PII)
- Prohibido registrar Información de Identificación Personal (PII) como correos electrónicos, nombres o teléfonos en logs.
- Prohibido registrar en logs el texto íntegro de tips/denuncias, tokens, claves de autenticación o secretos.
- Usar logs estructurados con metadatos no sensibles o identificadores opacos/hash.

## 5. Pruebas y Tests Adversariales
- Incluir tests unitarios que verifiquen el flujo nominal.
- Incluir al menos un test adversarial con payloads maliciosos comprobando que el endpoint rechaza la petición con código de error adecuado (400 Bad Request).
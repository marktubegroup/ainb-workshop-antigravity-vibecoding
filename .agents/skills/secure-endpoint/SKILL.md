---
name: secure-endpoint
description: Guía de mejores prácticas para la seguridad en endpoints expuestos, enfocada en la mitigación de inyecciones, fugas de secretos y datos personales.
---

# Desarrollo de Endpoints Seguros

Este documento define la guía técnica y los estándares de seguridad para el desarrollo y remediación de endpoints HTTP en esta base de código.

## 1. Validación por Schema
- Todos los datos recibidos a través de solicitudes HTTP (cuerpo, parámetros de consulta o headers) deben pasar por una validación estricta basada en esquemas estructurados o allowlists (listas de permitidos).
- Se deben rechazar de inmediato aquellas solicitudes con campos obligatorios vacíos o tipos de datos inesperados.

## 2. Sanitización de Inputs
- Para prevenir inyecciones (como Cross-Site Scripting - XSS o inyecciones SQL/NoSQL), se debe sanitizar cualquier entrada de texto libre eliminando o escapando etiquetas HTML, bloques `<script>`, y caracteres de escape problemáticos.

## 3. Secretos Externos y Secret Manager
- Jamás se deben declarar credenciales o tokens en código duro.
- Se debe prohibir el acceso directo a secretos mediante expresiones genéricas (ej. `process.env.ADMIN_TOKEN` en código de negocio). Se recomienda pasar las configuraciones desde un módulo de configuración centralizado y seguro, o mediante un Secret Manager en producción.

## 4. Headers de Seguridad
- Cada respuesta HTTP devuelta por el servidor debe establecer cabeceras (headers) de seguridad mínimas para proteger a los clientes contra secuestro de clics (Clickjacking), XSS, y forzar conexiones TLS seguras:
  - `Content-Security-Policy` (CSP): `default-src 'none'`
  - `X-Frame-Options`: `DENY`
  - `Strict-Transport-Security` (HSTS): `max-age=31536000; includeSubDomains`

## 5. Logs sin PII (Información de Identificación Personal)
- Está estrictamente prohibido registrar en logs datos sensibles del usuario o secretos de infraestructura.
- Antes de enviar payload a los logs, remueve datos como direcciones de contacto (correo, teléfono), textos libres ingresados por usuarios y tokens de autorización.

## 6. Test Adversarial
- Se deben escribir pruebas unitarias que simulen ataques y verifiquen el comportamiento defensivo del endpoint frente a un payload malicioso (ej. scripts maliciosos, etiquetas XSS o campos vacíos).

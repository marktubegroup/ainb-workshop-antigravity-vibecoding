---
name: secure-endpoint
description: Guía y directrices para crear, auditar y refactorizar endpoints HTTP seguros en JavaScript/TypeScript que manejen datos de usuarios, fuentes o audiencias.
---

# Skill: Secure Endpoint

Esta skill establece las pautas y el procedimiento estándar para garantizar que cualquier endpoint que reciba datos de fuentes externas o usuarios cumpla con principios de seguridad por defecto (*secure by default*).

## 1. Principios Fundamentales

1. **Validación por Schema y Sanitización de Inputs**:
   - Todo dato de entrada debe validarse rigurosamente respecto a un schema de tipos, longitud y formato.
   - Sanitizar y rechazar explícitamente cualquier payload malicioso (ej. inyecciones XSS `<script>`, SQLi, traversal o tags HTML no autorizados).
   - Devolver código de error `400 Bad Request` ante entradas inválidas o sospechosas.

2. **Gestión Segura de Secretos**:
   - Nunca hardcodear secretos, tokens, contraseñas ni cadenas de conexión en el código fuente.
   - Desacoplar la obtención de secretos del handler de aplicación utilizando una capa de configuración segura, variables de entorno protegidas o un **Secret Manager** (ej. AWS Secrets Manager, GCP Secret Manager, Vault).
   - No exponer secretos en respuestas HTTP ni en llamadas directas dentro de la lógica del endpoint.

3. **Control de Versiones y Archivos de Entorno**:
   - El archivo `.env` y variantes locales (`.env.local`, `.env.*`) deben estar estrictamente excluidos en `.gitignore`.
   - Mantener un archivo `.env.example` versionado que contenga únicamente placeholders genéricos sin secretos reales.
   - Retirar cualquier archivo `.env` del índice de Git si fue agregado previamente (`git rm --cached .env`).

4. **Headers de Seguridad HTTP**:
   - Todo endpoint debe responder con los headers de seguridad mínimos para proteger a clientes y navegadores:
     - `Content-Security-Policy` (CSP): Restringir la carga de recursos (ej. `default-src 'none'`).
     - `X-Frame-Options`: Prevenir ataques de clickjacking (ej. `DENY`).
     - `Strict-Transport-Security` (HSTS): Forzar el uso de conexiones seguras HTTPS (ej. `max-age=31536000; includeSubDomains`).

5. **Logs Seguros y Protección de PII**:
   - No registrar en logs Datos de Identificación Personal (PII), correos de contacto, texto del mensaje/denuncia, contraseñas, tokens de administración ni secretos.
   - Utilizar logs estructurados que registren exclusivamente metadatos de auditoría anonimizados (ej. `contentLength`, `hasContact: boolean`, `status: 200`).

6. **Estrategia de Pruebas y Test Adversarial**:
   - Incluir pruebas unitarias que verifiquen el flujo nominal exitoso.
   - Implementar al menos un **test adversarial con payload malicioso** (ej. intento de XSS o inyección) para comprobar el rechazo explícito (`400`).
   - Verificar mediante tests que ni las respuestas HTTP ni los logs expongan datos sensibles o tokens.

---

## 2. Checklist de Verificación para Endpoints

- [ ] ¿El endpoint valida todos los campos del payload de entrada contra un schema?
- [ ] ¿Se detectan y rechazan inputs maliciosos con código `400`?
- [ ] ¿Los secretos se gestionan fuera del handler mediante Secret Manager o capa de configuración segura?
- [ ] ¿Se devuelven los headers mínimos: `Content-Security-Policy`, `X-Frame-Options` y `Strict-Transport-Security`?
- [ ] ¿Los logs están limpios de PII (datos personales, contacto, texto) y secretos?
- [ ] ¿El archivo `.gitignore` ignora `.env`, `.env.local` y `.env.*`, mientras versiona `.env.example`?
- [ ] ¿Existe una suite de tests unitarios que incluye al menos un test adversarial con input malicioso?

---
name: secure-endpoint
description: Guía y directrices de seguridad para crear, auditar y refactorizar endpoints HTTP en JavaScript y TypeScript que reciben datos de usuarios, fuentes o audiencias.
---

# Secure Endpoint Skill

Esta skill define las directrices y estándares de seguridad obligatorios para implementar, revisar o refactorizar endpoints HTTP en proyectos JavaScript/TypeScript.

## Cuándo aplicar esta skill
Aplica esta skill siempre que se diseñe, construya o audite un endpoint que procese entradas externas, datos de formularios, tips, denuncias anónimas o interacción con usuarios.

---

## 1. Validación por Schema y Sanitización de Inputs
- **Validación por schema:** Toda entrada debe validarse rigurosamente contra un esquema definido (por ejemplo, tipos esperados, longitud máxima, campos requeridos y formatos válidos).
- **Sanitización:** Todo input de texto debe pasar por sanitización para prevenir ataques de inyección (XSS, SQLi, inyección de comandos o tags HTML maliciosos como `<script>`).
- **Rechazo explícito:** Si la entrada no cumple el esquema o contiene un payload malicioso / input malicioso, responder inmediatamente con un código de estado `400 Bad Request`.

---

## 2. Gestión Segura de Secretos
- **Secretos externos o Secret Manager:** Nunca incluir secretos hardcodeados en el código fuente. Utilizar un Secret Manager o capas de configuración segura externas.
- **Sin acceso directo a secretos en aplicación:** Evitar exponer variables sensibles en respuestas o código de aplicación.
- **Control de versiones:** Mantener `.env` y variantes locales (`.env.*`, `.env.local`) ignoradas en `.gitignore`. Versionar únicamente un `.env.example` con placeholders no sensibles y sin secretos reales.

---

## 3. Headers de Seguridad Mínimos
Todo endpoint debe incluir cabeceras de respuesta HTTP defensivas para mitigar vulnerabilidades comunes en navegadores:
- **Content-Security-Policy (CSP):** `default-src 'none'` (o directiva restrictiva acorde al caso de uso).
- **X-Frame-Options:** `DENY` para prevenir ataques de Clickjacking.
- **Strict-Transport-Security (HSTS):** `max-age=31536000; includeSubDomains` para forzar conexiones HTTPS seguras.

---

## 4. Logs Estructurados sin PII ni Secretos
- **Privacidad por diseño (Logs sin PII):** No registrar en logs información de identificación personal (PII), direcciones de correo, datos de contacto, nombres ni el texto sensible de los envíos.
- **Sin secretos en logs:** Jamás imprimir tokens, claves de API, contraseñas ni secretos en los logs.
- **Trazabilidad segura:** Utilizar logs estructurados con metadatos anónimos y seguros (como identificadores de evento, timestamp, estado del procesamiento o tamaño del contenido).

---

## 5. Pruebas Adversarias y Verificación
- **Tests unitarios:** Comprobar el flujo nominal de peticiones válidas y respuestas correctas.
- **Test adversarial:** Incluir pruebas con payload malicioso (intentos de XSS, strings vacíos, payloads desproporcionados) para verificar que el endpoint responde con rechazo explícito (`400 Bad Request`).
- **Verificación de fugas:** Validar mediante assertions que ni los logs ni los cuerpos de respuesta incluyan datos de contacto, PII, tokens o secretos.

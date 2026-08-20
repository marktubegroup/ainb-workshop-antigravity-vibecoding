---
name: secure-endpoint
description: >-
  Skill para crear, auditar y asegurar endpoints en aplicaciones JavaScript y TypeScript.
  Exige validación por schema, sanitización de inputs, secretos externos o Secret Manager,
  headers de seguridad, logs sin PII y tests adversariales con payloads maliciosos.
---

# Secure Endpoint Skill

Esta skill proporciona las directrices y estándares obligatorios para la implementación y revisión de endpoints seguros en aplicaciones JavaScript/TypeScript.

## Principios y Requisitos Obligatorios

### 1. Validación por Schema y Sanitización de Inputs
- **Validación estricta**: Todos los payloads entrantes deben validarse contra un schema estricto. Rechazar explícitamente cualquier input inválido o vacío con un código de estado HTTP 400.
- **Sanitización de inputs**: Sanitizar cualquier texto recibido para prevenir inyecciones HTML/XSS y otros vectores de ataque. Rechazar cualquier payload malicioso como etiquetas `<script>`.

### 2. Gestión de Secretos y Configuración
- **Secretos externos o Secret Manager**: Nunca escribir ni hardcodear secretos, claves API, tokens de administración o contraseñas en el código fuente ni en repositorios.
- **Configuración mediante entorno seguro**: Los secretos deben ser inyectados externamente vía variables de entorno o un gestor de secretos en tiempo de ejecución.
- **Manejo de archivos `.env`**:
  - `.env` debe estar ignorado en el `.gitignore` y no ser versionado jamás.
  - Se debe proveer un archivo `.env.example` versionado que contenga únicamente placeholders o nombres de variables, sin secretos reales ni valores sensibles.

### 3. Headers de Seguridad del Navegador
Todo handler o endpoint HTTP debe incluir al menos los siguientes headers de seguridad en sus respuestas:
- `Content-Security-Policy`: `"default-src 'none'"`
- `X-Frame-Options`: `'DENY'`
- `Strict-Transport-Security`: `'max-age=31536000; includeSubDomains'`

### 4. Logs Seguros y Protección de PII (Datos Personales)
- **Logs sin PII ni datos personales**: No registrar información de contacto (emails, teléfonos), nombres, ni el texto íntegro de mensajes sensibles o denuncias en los logs.
- **No registrar secretos**: Nunca loguear tokens, claves de API, contraseñas ni cadenas de conexión a base de datos.
- **Logs estructurados anonymized**: Registrar únicamente metadatos mínimos y seguros (ej. identificadores anónimos, códigos de estado, timestamps).

### 5. Pruebas y Tests Adversariales
- Implementar tests unitarios para verificar el comportamiento correcto del endpoint ante casos de éxito.
- Incluir obligatoriamente al menos un **test adversarial** que envíe payloads maliciosos (ej. inyección XSS `<script>alert("xss")</script>`) para garantizar que el endpoint rechace la solicitud con error `400`.

## Checklist de Verificación para Endpoints

- [ ] ¿El endpoint rechaza campos vacíos, mal formados o con código malicioso (XSS)?
- [ ] ¿Se devuelven los headers CSP, X-Frame-Options y HSTS en cada respuesta?
- [ ] ¿Los logs excluyen cualquier PII, información de contacto, texto sensible y secretos?
- [ ] ¿La respuesta HTTP evita exponer datos de contacto o textos sensibles en su cuerpo?
- [ ] ¿No existen referencias directas a secretos ni valores hardcodeados en el código?
- [ ] ¿El archivo `.env` está en `.gitignore` y existe `.env.example` sin claves reales?
- [ ] ¿Se cuenta con un test adversarial pasando un payload malicioso?

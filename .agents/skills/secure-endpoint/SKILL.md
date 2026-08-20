---
name: secure-endpoint
description: >-
  Crea o revisa endpoints HTTP en JavaScript/TypeScript garantizando seguridad por defecto:
  validación por schema, sanitización de inputs, secretos externos o Secret Manager,
  headers de seguridad HTTP, logs estructurados sin PII ni datos sensibles, y tests unitarios y adversariales.
---

# Secure Endpoint Skill

Esta skill proporciona las pautas y procedimientos necesarios para implementar y auditar endpoints HTTP en JavaScript/TypeScript garantizando un enfoque de seguridad por defecto.

## Cuándo usar esta skill

Utiliza esta skill cuando crees, refactorices o revises un endpoint HTTP que reciba datos de usuarios, fuentes externas o audiencias públicas.

---

## Principios y Requisitos de Seguridad

### 1. Validación por Schema y Sanitización de Inputs
- **Validación por Schema**: Todos los datos de entrada recibidos en el payload (`req.body`, parámetros de query o headers) deben validarse contra un esquema estricto (ej. Zod, Joi, Valibot o validación manual rigurosa).
- **Sanitización de Inputs**: Eliminar o codificar cualquier contenido potencialmente peligroso (ej. fragmentos de HTML/JavaScript como `<script>` para prevenir Cross-Site Scripting / XSS).
- **Rechazo Explícito**: Si el input es inválido o contiene un payload malicioso, el endpoint debe rechazar la solicitud inmediatamente respondiendo con estado HTTP 400 (Bad Request) o lanzando una excepción controlada.

### 2. Gestión de Secretos y Entorno
- **Secretos Externos o Secret Manager**: Los secretos, tokens de API y credenciales de base de datos nunca deben estar hardcodeados en el código fuente ni en el control de versiones. Deben ser provistos mediante un Secret Manager o un servicio externo seguro.
- **Capa de Configuración Segura**: No acceder directamente a variables de entorno sensibles (como `process.env.SECRET`) desde la lógica de la aplicación; utilizar un módulo de configuración encapsulado.
- **Archivos de Entorno**:
  - El archivo `.env` debe estar ignorado explícitamente en el `.gitignore`.
  - El archivo `.env.example` debe versionarse obligatoriamente y contener únicamente placeholders seguros sin secretos reales.

### 3. Headers de Seguridad HTTP
Todo endpoint debe retornar explícitamente los siguientes headers de seguridad mínimos en sus respuestas:
- **`Content-Security-Policy` (CSP)**: `default-src 'none'`
- **`X-Frame-Options`**: `DENY`
- **`Strict-Transport-Security` (HSTS)**: `max-age=31536000; includeSubDomains`

### 4. Registros y Logs sin PII
- **Privacidad y Cumplimiento**: Queda estrictamente prohibido registrar PII (Información de Identificación Personal como emails, nombres, direcciones de contacto), tokens, contraseñas o el texto completo de las publicaciones/tips.
- **Logs Estructurados**: Los registros del sistema solo deben incluir metadatos inocuos y códigos de estado/evento para auditoría sin comprometer la privacidad.

### 5. Cobertura de Pruebas: Tests Unitarios y Test Adversarial
- **Pruebas Unitarias**: Validar el funcionamiento correcto ante entradas válidas y esperadas.
- **Test Adversarial**: Incluir al menos una prueba de estrés o test adversarial que envíe un payload malicioso (ej. scripts inyectados, cadenas vacías o tipos incorrectos) para verificar que:
  1. La solicitud sea rechazada con estado HTTP 400.
  2. Se devuelvan los headers de seguridad correspondientes.
  3. No se filtren ni registren datos sensibles en los logs.

---

## Procedimiento Paso a Paso

1. **Revisar el Código del Endpoint**:
   - Verificar el manejo de `body` o inputs recibidos.
   - Confirmar que exista una validación por schema y sanitización.

2. **Auditar el Almacenamiento de Secretos**:
   - Comprobar que `.env` esté en `.gitignore` y que `.env.example` no exponga credenciales realistas.
   - Reemplazar cualquier acceso directo a variables de entorno sensibles por una abstracción o Secret Manager.

3. **Configurar Headers HTTP**:
   - Agregar los encabezados CSP, X-Frame-Options y HSTS en la respuesta del handler.

4. **Verificar el Logger**:
   - Inspeccionar cada llamada a `logger.info`, `logger.error`, etc.
   - Eliminar cualquier argumento que incluya datos personales o texto de usuario.

5. **Ejecutar Pruebas**:
   - Ejecutar la suite de tests (`npm test` o test runner del proyecto) incluyendo el test adversarial para confirmar que el endpoint es seguro.

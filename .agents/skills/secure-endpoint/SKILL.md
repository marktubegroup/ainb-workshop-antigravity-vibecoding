# Secure Endpoint Skill

Esta skill audita y endurece endpoints HTTP y funciones handler garantizando seguridad por defecto.

## Reglas de Implementación

1. **Validación por Schema y Sanitización:**
   - Validar estrictamente la estructura de los payloads (tipos de datos, longitudes mínimas y máximas).
   - Sanitizar entradas para mitigar inyecciones (XSS, SQLi, inyecciones de comandos) y rechazar payloads maliciosos.

2. **Gestión Segura de Secretos:**
   - Nunca almacenar credenciales en el código fuente ni versionar archivos `.env`.
   - Utilizar Secret Manager o variables de entorno gestionadas externamente.

3. **Headers de Seguridad Mínimos:**
   - Incluir obligatoriamente en todas las respuestas:
     - `Content-Security-Policy` (CSP)
     - `Strict-Transport-Security` (HSTS)
     - `X-Frame-Options: DENY`

4. **Ofuscación y Privacidad en Logs (No PII):**
   - No registrar información de identificación personal (PII), textos del tip/denuncia, contraseñas, tokens o secretos en logs.
   - Limitar los registros a metadatos de auditoría seguros (ej. timestamps, IDs opacos o códigos de estado).

5. **Pruebas Adversariales:**
   - Diseñar y ejecutar test adversarial que compruebe respuestas ante ataques de inyección, payloads inválidos y fugas de información.
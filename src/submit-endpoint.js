// Handler seguro para un POST /submit de tips o denuncias anonimas.

const SECURITY_HEADERS = {
  'Content-Security-Policy': "default-src 'none'",
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Frame-Options': 'DENY'
};
// Detección de patrones maliciosos (ej. inyecciones XSS / scripts)
const MALICIOUS_PATTERNS = /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>|javascript:|onerror=|onload=/i;

export function handleSubmit(request, logger = console) {
  const body = request?.body;

  // 1. Validar que exista el cuerpo de la petición
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return {
      status: 400,
      headers: SECURITY_HEADERS,
      body: { ok: false, error: 'Invalid payload' }
    };
  }

  const { text, contact } = body;

  // 2. Validar que 'text' sea obligatorio, string no vacío y de longitud razonable
  if (typeof text !== 'string' || text.trim().length === 0 || text.length > 5000) {
    return {
      status: 400,
      headers: SECURITY_HEADERS,
      body: { ok: false, error: 'Invalid text' }
    };
  }

  // 3. Rechazar payloads maliciosos
  if (MALICIOUS_PATTERNS.test(text) || (contact && typeof contact === 'string' && MALICIOUS_PATTERNS.test(contact))) {
    return {
      status: 400,
      headers: SECURITY_HEADERS,
      body: { ok: false, error: 'Malicious content rejected' }
    };
  }

  // 4. Validar campo opcional 'contact' si está presente
  if (contact !== undefined && (typeof contact !== 'string' || contact.length > 255)) {
    return {
      status: 400,
      headers: SECURITY_HEADERS,
      body: { ok: false, error: 'Invalid contact' }
    };
  }

  // 5. Log seguro (Zero-PII: sin texto, sin contacto y sin tokens)
  logger.info('new tip received', {
    hasContact: Boolean(contact)
  });

  // 6. Respuesta exitosa con headers de seguridad y sin exponer secretos
  return {
    status: 200,
    headers: SECURITY_HEADERS,
    body: {
      ok: true
    }
  };
}
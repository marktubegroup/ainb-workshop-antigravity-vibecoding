// Headers de seguridad minimos requeridos
const SECURITY_HEADERS = {
  'Content-Security-Policy': "default-src 'none'",
  'X-Frame-Options': 'DENY',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains'
};

/**
 * Valida y sanitiza las entradas del formulario de tip/denuncia.
 * @param {any} body
 * @returns {{ valid: boolean, sanitized?: { text: string, contact?: string } }}
 */
function validateAndSanitize(body) {
  if (!body || typeof body !== 'object') {
    return { valid: false };
  }

  const { text, contact } = body;

  // Validacion de texto: requerido, tipo string, no vacio tras trim
  if (typeof text !== 'string' || text.trim().length === 0) {
    return { valid: false };
  }

  // Deteccion y rechazo de payload malicioso (ej. scripts, XSS, inyecciones)
  const maliciousPattern = /<[^>]*>|javascript:|alert\(|onerror=|onload=/i;
  if (maliciousPattern.test(text)) {
    return { valid: false };
  }

  // Validacion de contacto opcional
  if (contact !== undefined && typeof contact !== 'string') {
    return { valid: false };
  }

  if (contact && maliciousPattern.test(contact)) {
    return { valid: false };
  }

  return {
    valid: true,
    sanitized: {
      text: text.trim(),
      contact: contact ? contact.trim() : undefined
    }
  };
}

/**
 * Handler seguro para POST /submit de tips o denuncias anonimas.
 * @param {object} request
 * @param {object} [logger=console]
 * @returns {object} Respuesta HTTP
 */
export function handleSubmit(request, logger = console) {
  const body = request?.body;
  const validation = validateAndSanitize(body);

  if (!validation.valid) {
    return {
      status: 400,
      headers: SECURITY_HEADERS,
      body: {
        ok: false,
        error: 'Invalid or rejected payload'
      }
    };
  }

  // Log estructurado sin PII, sin contenido sensible del tip, ni credenciales
  logger.info('tip received', {
    receivedAt: new Date().toISOString(),
    hasContact: Boolean(validation.sanitized.contact)
  });

  // Respuesta segura sin exponer datos personales, secretos ni tokens
  return {
    status: 200,
    headers: SECURITY_HEADERS,
    body: {
      ok: true,
      message: 'Tip received successfully'
    }
  };
}


// Headers de seguridad minimos para proteger respuestas HTTP
const SECURITY_HEADERS = Object.freeze({
  'Content-Security-Policy': "default-src 'none'",
  'X-Frame-Options': 'DENY',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains'
});

// Patron para detectar inyecciones XSS, scripts o etiquetas HTML no deseadas
const MALICIOUS_CONTENT_PATTERN = /<[^>]*>|javascript:|data:/i;

/**
 * Valida y sanitiza el payload de la peticion de envio de tips/denuncias.
 * @param {object} body - Cuerpo de la peticion entrante.
 * @returns {{ valid: boolean, sanitized?: { text: string, contact: string } }}
 */
function validateAndSanitize(body) {
  if (!body || typeof body !== 'object') {
    return { valid: false };
  }

  const { text, contact } = body;

  // Validacion de texto: obligatorio, string no vacio, sin tags HTML ni scripts
  if (typeof text !== 'string' || !text.trim() || MALICIOUS_CONTENT_PATTERN.test(text)) {
    return { valid: false };
  }

  // Validacion de contacto: opcional, si existe debe ser string y no contener contenido malicioso
  let sanitizedContact = '';
  if (contact !== undefined && contact !== null && contact !== '') {
    if (typeof contact !== 'string' || MALICIOUS_CONTENT_PATTERN.test(contact)) {
      return { valid: false };
    }
    sanitizedContact = contact.trim();
  }

  return {
    valid: true,
    sanitized: {
      text: text.trim(),
      contact: sanitizedContact
    }
  };
}

/**
 * Handler seguro para POST /submit de tips o denuncias anonimas.
 * No registra PII ni expone secretos en codigo o respuestas.
 * @param {{ body?: { text?: unknown, contact?: unknown } }} request
 * @param {{ info: Function, warn?: Function, error?: Function }} logger
 * @returns {{ status: number, headers: Record<string, string>, body: { ok: boolean, received?: boolean, error?: string } }}
 */
export function handleSubmit(request = {}, logger = console) {
  const body = request.body || {};
  const validation = validateAndSanitize(body);

  if (!validation.valid) {
    logger.info('Submission rejected due to validation failure', {
      valid: false
    });

    return {
      status: 400,
      headers: { ...SECURITY_HEADERS },
      body: {
        ok: false,
        error: 'Invalid or malicious input'
      }
    };
  }

  // Registro de observabilidad seguro: solo metadatos anonimizados sin PII ni secretos
  logger.info('Submission accepted', {
    hasContact: Boolean(validation.sanitized.contact),
    textLength: validation.sanitized.text.length
  });

  return {
    status: 200,
    headers: { ...SECURITY_HEADERS },
    body: {
      ok: true,
      received: true
    }
  };
}

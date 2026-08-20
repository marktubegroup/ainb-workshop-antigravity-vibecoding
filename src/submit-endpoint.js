// Handler seguro para POST /submit de tips o denuncias anonimas.

const SECURITY_HEADERS = {
  'Content-Security-Policy': "default-src 'none'",
  'X-Frame-Options': 'DENY',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains'
};

function isValidInput(body) {
  if (!body || typeof body !== 'object') {
    return false;
  }

  const { text, contact } = body;

  if (typeof text !== 'string' || text.trim().length === 0 || text.length > 5000) {
    return false;
  }

  // Rechazar scripts, etiquetas HTML o payloads maliciosos
  if (/<[a-z/][\s\S]*>/i.test(text) || /javascript:/i.test(text)) {
    return false;
  }

  if (contact !== undefined && typeof contact !== 'string') {
    return false;
  }

  return true;
}

export function handleSubmit(request, logger = console) {
  const body = request?.body || {};

  if (!isValidInput(body)) {
    return {
      status: 400,
      headers: { ...SECURITY_HEADERS },
      body: {
        ok: false,
        error: 'Invalid input'
      }
    };
  }

  // Registrar evento estructurado sin PII, contacto ni texto sensible
  logger.info('tip received successfully', {
    status: 'accepted'
  });

  return {
    status: 200,
    headers: { ...SECURITY_HEADERS },
    body: {
      ok: true
    }
  };
}

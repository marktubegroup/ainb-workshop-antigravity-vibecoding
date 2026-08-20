const SECURITY_HEADERS = Object.freeze({
  'Content-Security-Policy': "default-src 'none'",
  'X-Frame-Options': 'DENY',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains'
});

const MALICIOUS_PAYLOAD_PATTERN = /<script\b[^>]*>([\s\S]*?)<\/script>|<[^>]+>|javascript:|onerror=|onload=/i;

function isValidTipPayload(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return false;
  }

  const { text, contact } = body;

  if (typeof text !== 'string' || !text.trim()) {
    return false;
  }

  if (MALICIOUS_PAYLOAD_PATTERN.test(text)) {
    return false;
  }

  if (contact !== undefined && contact !== null && typeof contact !== 'string') {
    return false;
  }

  if (typeof contact === 'string' && contact.trim() && MALICIOUS_PAYLOAD_PATTERN.test(contact)) {
    return false;
  }

  return true;
}

// Handler seguro para POST /submit de tips o denuncias anonimas
export function handleSubmit(request, logger = console) {
  const body = request?.body;

  if (!isValidTipPayload(body)) {
    return {
      status: 400,
      headers: { ...SECURITY_HEADERS },
      body: {
        ok: false,
        error: 'Invalid or rejected payload'
      }
    };
  }

  // Structured logging sin PII, sin datos de contacto, sin texto sensible ni secretos
  logger.info('tip_submission_received', {
    status: 'accepted',
    timestamp: new Date().toISOString()
  });

  return {
    status: 200,
    headers: { ...SECURITY_HEADERS },
    body: {
      ok: true
    }
  };
}

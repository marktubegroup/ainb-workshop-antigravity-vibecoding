const SECURITY_HEADERS = {
  'Content-Security-Policy': "default-src 'none'",
  'X-Frame-Options': 'DENY',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains'
};

const MALICIOUS_PAYLOAD_PATTERN = /<[^>]*>|javascript:|data:\s*text\/html/i;

function isValidInput(body) {
  if (!body || typeof body !== 'object') {
    return false;
  }

  const { text, contact } = body;

  if (typeof text !== 'string' || text.trim().length === 0) {
    return false;
  }

  if (MALICIOUS_PAYLOAD_PATTERN.test(text)) {
    return false;
  }

  if (contact !== undefined && contact !== null && contact !== '') {
    if (typeof contact !== 'string' || MALICIOUS_PAYLOAD_PATTERN.test(contact)) {
      return false;
    }
  }

  return true;
}

export function handleSubmit(request, logger = console) {
  const body = request?.body;

  if (!isValidInput(body)) {
    return {
      status: 400,
      headers: { ...SECURITY_HEADERS },
      body: {
        ok: false,
        error: 'Invalid or malicious input'
      }
    };
  }

  // Safe audit log without PII, contact, text, or secrets
  logger.info('tip received');

  return {
    status: 200,
    headers: { ...SECURITY_HEADERS },
    body: {
      ok: true
    }
  };
}

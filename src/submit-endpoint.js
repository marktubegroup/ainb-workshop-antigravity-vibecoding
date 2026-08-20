// Handler seguro para POST /submit de tips o denuncias anonimas.
const SECURITY_HEADERS = {
  'Content-Security-Policy': "default-src 'none'",
  'X-Frame-Options': 'DENY',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains'
};

const MALICIOUS_INPUT_PATTERN = /<[^>]*>|javascript:|data:/i;

function validateAndSanitize(body) {
  if (!body || typeof body !== 'object') {
    return { valid: false };
  }

  const rawText = body.text;
  const rawContact = body.contact;

  if (typeof rawText !== 'string') {
    return { valid: false };
  }

  const text = rawText.trim();
  if (text.length === 0 || text.length > 5000) {
    return { valid: false };
  }

  if (MALICIOUS_INPUT_PATTERN.test(text)) {
    return { valid: false };
  }

  if (rawContact !== undefined && rawContact !== null && rawContact !== '') {
    if (typeof rawContact !== 'string') {
      return { valid: false };
    }
    const contact = rawContact.trim();
    if (contact.length > 255 || MALICIOUS_INPUT_PATTERN.test(contact)) {
      return { valid: false };
    }
  }

  return {
    valid: true,
    textLength: text.length,
    hasContactInfo: Boolean(rawContact && String(rawContact).trim().length > 0)
  };
}

export function handleSubmit(request, logger = console) {
  const body = request?.body || {};
  const validation = validateAndSanitize(body);

  if (!validation.valid) {
    return {
      status: 400,
      headers: SECURITY_HEADERS,
      body: {
        ok: false,
        error: 'Invalid input or malicious payload rejected'
      }
    };
  }

  logger.info('tip_submission_processed', {
    textLength: validation.textLength,
    hasContact: validation.hasContactInfo
  });

  return {
    status: 200,
    headers: SECURITY_HEADERS,
    body: {
      ok: true
    }
  };
}

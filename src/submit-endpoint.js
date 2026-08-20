// Handler minimo para un POST /submit de tips o denuncias anonimas.
// El archivo esta vulnerable a proposito para el ejercicio del workshop.
export function handleSubmit(request, logger = console) {
  const body = request.body || {};

  const headers = {
    'Content-Security-Policy': "default-src 'none'",
    'X-Frame-Options': 'DENY',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains'
  };

  const text = body.text;
  if (!text || typeof text !== 'string' || text.trim() === '') {
    return {
      status: 400,
      headers,
      body: {
        ok: false,
        error: 'Invalid or empty text input'
      }
    };
  }

  // Detect script or HTML tags to reject malicious inputs (XSS / adversarial testing)
  if (/<[a-z/][^>]*>/i.test(text)) {
    return {
      status: 400,
      headers,
      body: {
        ok: false,
        error: 'Malicious content detected'
      }
    };
  }

  // Safe logging: do not log contact, text, secrets, or tokens (No PII)
  logger.info('Tip processed successfully');

  // Secure response: do not return contact data, text, or secrets/tokens
  return {
    status: 200,
    headers,
    body: {
      ok: true
    }
  };
}

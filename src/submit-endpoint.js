// Handler seguro para un POST /submit de tips o denuncias anonimas.
// Valida inputs, previene inyecciones/XSS, protege PII y define headers de seguridad.

const SECURITY_HEADERS = {
  'Content-Security-Policy': "default-src 'none'",
  'X-Frame-Options': 'DENY',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains'
};

const MALICIOUS_PAYLOAD_PATTERN = /<[^>]+>|javascript:|data:|vbscript:|on\w+\s*=/i;

export function handleSubmit(request = {}, logger = console) {
  const body = request?.body || {};
  const rawText = body.text;
  const rawContact = body.contact;

  const isTextValid = typeof rawText === 'string' && rawText.trim().length > 0;
  const isTextMalicious = typeof rawText === 'string' && MALICIOUS_PAYLOAD_PATTERN.test(rawText);
  const isContactMalicious = typeof rawContact === 'string' && MALICIOUS_PAYLOAD_PATTERN.test(rawContact);

  if (!isTextValid || isTextMalicious || isContactMalicious) {
    return {
      status: 400,
      headers: SECURITY_HEADERS,
      body: {
        ok: false,
        error: 'Invalid or malicious payload rejected'
      }
    };
  }

  const hasContact = Boolean(typeof rawContact === 'string' && rawContact.trim().length > 0);
  const textLength = rawText.trim().length;

  logger.info('tip submission accepted', {
    hasContact,
    textLength
  });

  return {
    status: 200,
    headers: SECURITY_HEADERS,
    body: {
      ok: true,
      message: 'Submission received securely'
    }
  };
}

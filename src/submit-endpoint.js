// Handler seguro para POST /submit de tips o denuncias anónimas.

const SECURITY_HEADERS = {
  'Content-Security-Policy': "default-src 'none'",
  'X-Frame-Options': 'DENY',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains'
};

const DANGEROUS_PATTERNS = [
  /<[^>]*script/i,
  /<[^>]+>/,
  /javascript:/i,
  /on\w+\s*=/i
];

function isMalicious(text) {
  return DANGEROUS_PATTERNS.some((pattern) => pattern.test(text));
}

export function handleSubmit(request, logger = console) {
  const body = request?.body || {};
  const text = typeof body.text === 'string' ? body.text.trim() : '';

  // Validación y rechazo explícito de input vacío o malicioso
  if (!text || isMalicious(text)) {
    return {
      status: 400,
      headers: SECURITY_HEADERS,
      body: {
        ok: false,
        error: 'Invalid or malicious submission'
      }
    };
  }

  // Registro seguro y estructurado sin PII, sin texto del tip ni secretos
  logger.info('tip submission received', {
    status: 'accepted',
    size: text.length
  });

  return {
    status: 200,
    headers: SECURITY_HEADERS,
    body: {
      ok: true,
      status: 'received'
    }
  };
}

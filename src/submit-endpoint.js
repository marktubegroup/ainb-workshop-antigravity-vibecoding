// Configuración segura abstracta (simula un Secret Manager / Config Provider)
function getSecureConfig() {
  return {
    routerId: process.env.APP_ROUTER_ID || 'secure-routing'
  };
}

const SECURITY_HEADERS = {
  'Content-Security-Policy': "default-src 'none'",
  'X-Frame-Options': 'DENY',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains'
};

function isValidInput(text) {
  if (!text || typeof text !== 'string') return false;
  const trimmed = text.trim();
  if (trimmed === '') return false;
  if (/<[^>]*>/g.test(trimmed) || /script/i.test(trimmed)) return false;
  return true;
}

export function handleSubmit(request, logger = console) {
  const body = request.body || {};
  const config = getSecureConfig();

  if (!isValidInput(body.text)) {
    return {
      status: 400,
      headers: { ...SECURITY_HEADERS },
      body: { error: 'Invalid or malicious tip text' }
    };
  }

  // Registros seguros: sin PII (contacto, texto del tip) ni secretos
  logger.info('new tip received', {
    status: 'received',
    routedWith: config.routerId
  });

  return {
    status: 200,
    headers: { ...SECURITY_HEADERS },
    body: {
      ok: true
    }
  };
}

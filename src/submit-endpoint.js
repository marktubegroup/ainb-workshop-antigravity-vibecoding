// Handler para un POST /submit de tips o denuncias anonimas con seguridad por defecto.
export function handleSubmit(request, logger = console) {
  const securityHeaders = {
    'Content-Security-Policy': "default-src 'none'",
    'X-Frame-Options': 'DENY',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains'
  };

  const body = request?.body || {};
  const text = typeof body.text === 'string' ? body.text.trim() : '';

  // Rechazo explicito de input invalido, vacio o malicioso (XSS / html tags)
  const isMalicious = /<[^>]*>/i.test(text);
  if (!text || isMalicious) {
    return {
      status: 400,
      headers: securityHeaders,
      body: { ok: false, error: 'Invalid or malicious tip content' }
    };
  }

  // Registra solo metricas de evento estructuradas sin PII ni secretos
  logger.info('new tip received', {
    receivedAt: new Date().toISOString(),
    hasContact: Boolean(body.contact)
  });

  return {
    status: 200,
    headers: securityHeaders,
    body: {
      ok: true,
      message: 'Tip received securely'
    }
  };
}

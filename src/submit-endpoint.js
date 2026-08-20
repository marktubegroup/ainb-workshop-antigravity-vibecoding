// Handler para un POST /submit de tips o denuncias anonimas (endpoint seguro).
export function handleSubmit(request, logger = console) {
  const body = request?.body || {};
  const text = typeof body.text === 'string' ? body.text.trim() : '';

  const headers = {
    'Content-Security-Policy': "default-src 'none'",
    'X-Frame-Options': 'DENY',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains'
  };

  // Validacion y sanitizacion: rechazar texto vacio o con etiquetas script/HTML maliciosas
  if (!text || /<script/i.test(text) || /<[^>]*>/i.test(text)) {
    return {
      status: 400,
      headers,
      body: {
        ok: false,
        error: 'Invalid or malicious tip content'
      }
    };
  }

  // Log seguro sin PII, contacto, texto ni secretos
  logger.info('tip submission processed successfully');

  return {
    status: 200,
    headers,
    body: {
      ok: true,
      message: 'Tip recibido correctamente'
    }
  };
}


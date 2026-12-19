const MAX_MESSAGE_LENGTH = 2_000
const MODEL_TIMEOUT_MS = 20_000

function sendJson(response, status, payload) {
  response.status(status).setHeader('Content-Type', 'application/json; charset=utf-8')
  response.setHeader('Cache-Control', 'no-store')
  response.end(JSON.stringify(payload))
}

export default async function handler(request, response) {
  const allowedOrigin = process.env.ALLOWED_ORIGIN
  const requestOrigin = request.headers.origin

  if (allowedOrigin && requestOrigin === allowedOrigin) {
    response.setHeader('Access-Control-Allow-Origin', allowedOrigin)
    response.setHeader('Vary', 'Origin')
    response.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
    response.setHeader('Access-Control-Allow-Headers', 'Content-Type')
    response.setHeader('Access-Control-Max-Age', '86400')
  }

  if (request.method === 'OPTIONS') {
    if (!allowedOrigin || requestOrigin !== allowedOrigin) {
      return sendJson(response, 403, { error: 'Origin is not allowed.' })
    }
    response.statusCode = 204
    return response.end()
  }

  if (requestOrigin && (!allowedOrigin || requestOrigin !== allowedOrigin)) {
    return sendJson(response, 403, { error: 'Origin is not allowed.' })
  }

  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST, OPTIONS')
    return sendJson(response, 405, { error: 'Method not allowed.' })
  }

  const message = request.body?.message
  if (typeof message !== 'string' || !message.trim()) {
    return sendJson(response, 400, { error: 'Message must be a non-empty string.' })
  }
  if (message.trim().length > MAX_MESSAGE_LENGTH) {
    return sendJson(response, 413, { error: `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.` })
  }

  const apiKey = process.env.OPENROUTER_API_KEY
  if (!apiKey) return sendJson(response, 500, { error: 'Chat service is not configured.' })

  try {
    const upstream = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'X-Title': 'PULSAR Deep Space Observatory',
        ...(allowedOrigin ? { 'HTTP-Referer': allowedOrigin } : {}),
      },
      body: JSON.stringify({
        model: 'meta-llama/llama-3.3-70b-instruct:free',
        messages: [
          {
            role: 'system',
            content: 'Ты увлечённый астрофизик. Давай краткие, научно точные ответы на русском языке. Если вопрос выходит за пределы надёжных знаний, честно обозначь неопределённость.',
          },
          { role: 'user', content: message.trim() },
        ],
      }),
      signal: AbortSignal.timeout(MODEL_TIMEOUT_MS),
    })

    if (!upstream.ok) {
      return sendJson(response, 502, { error: 'The model service could not complete the request.' })
    }

    const data = await upstream.json()
    const answer = data.choices?.[0]?.message?.content
    if (typeof answer !== 'string' || !answer.trim()) {
      return sendJson(response, 502, { error: 'The model service returned an empty answer.' })
    }
    return sendJson(response, 200, { answer: answer.trim() })
  } catch (error) {
    const timedOut = error?.name === 'TimeoutError' || error?.name === 'AbortError'
    return sendJson(response, timedOut ? 504 : 502, {
      error: timedOut ? 'The model service timed out.' : 'The model service is unavailable.',
    })
  }
}

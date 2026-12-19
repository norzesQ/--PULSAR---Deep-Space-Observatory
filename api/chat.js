export default async function handler(req, res) {
  const defaultOrigin = 'https://' + 'norzesq.github.io'
  const allowedOrigin = (process.env.ALLOWED_ORIGIN || defaultOrigin).trim()
  const requestOrigin = req.headers.origin || ''

  if (requestOrigin === allowedOrigin) {
    res.setHeader('Access-Control-Allow-Origin', allowedOrigin)
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(204).end()
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  if (requestOrigin && requestOrigin !== allowedOrigin) {
    return res.status(403).json({ error: 'Origin not allowed' })
  }

  const apiKey = (process.env.OPENROUTER_API_KEY || '').trim()
  if (!apiKey) {
    return res.status(500).json({ error: 'OPENROUTER_API_KEY is missing' })
  }

  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : ''
  if (!message || message.length > 1000) {
    return res.status(400).json({ error: 'Invalid message length' })
  }

  const apiUrl = 'https://' + 'openrouter.ai' + '/api/v1/chat/completions'
  const models = ['openrouter/free', 'google/gemma-3-27b-it:free']
  let lastError = 'Unknown upstream error'

  for (const model of models) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': allowedOrigin,
          'X-Title': 'PULSAR Deep Space Observatory'
        },
        body: JSON.stringify({
          model,
          messages: [
            {
              role: 'system',
              content: 'Ты увлечённый астрофизик в цифровой обсерватории PULSAR. Отвечай кратко (3–5 предложений), научно точно, увлекательно и на русском языке.'
            },
            { role: 'user', content: message }
          ]
        })
      })

      const data = await response.json()
      if (response.ok && data?.choices?.[0]?.message?.content) {
        return res.status(200).json({ answer: data.choices[0].message.content.trim() })
      }
      lastError = data?.error?.message || `HTTP ${response.status}`
    } catch (err) {
      lastError = err.message || 'Network failure'
    }
  }

  return res.status(502).json({ error: lastError })
}

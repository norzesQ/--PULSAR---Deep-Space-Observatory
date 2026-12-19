import { getDemoAnswer } from './demoAnswers.js'

// Static GitHub Pages builds use the local demo. A server deployment can inject
// a provider that calls its own authenticated backend endpoint.
export const demoAnswerProvider = async (question) => getDemoAnswer(question)

const REQUEST_TIMEOUT_MS = 25_000
const RETRY_DELAY_MS = 800
const RETRYABLE_STATUSES = new Set([502, 503, 504])

const wait = (duration) => new Promise((resolve) => setTimeout(resolve, duration))

export function createServerAnswerProvider({ endpoint }) {
  return async (question) => {
    if (!endpoint) return demoAnswerProvider(question)

    for (let attempt = 0; attempt < 2; attempt += 1) {
      let response
      try {
        response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: question }),
          signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        })
      } catch {
        if (attempt === 0) {
          await wait(RETRY_DELAY_MS)
          continue
        }
        return demoAnswerProvider(question)
      }

      if (RETRYABLE_STATUSES.has(response.status)) {
        if (attempt === 0) {
          await wait(RETRY_DELAY_MS)
          continue
        }
        return demoAnswerProvider(question)
      }

      if (!response.ok) return demoAnswerProvider(question)

      try {
        const data = await response.json()
        if (typeof data.answer === 'string' && data.answer.trim()) return data.answer
      } catch {
        // A successful HTTP response with invalid JSON falls back to the local answer.
      }
      return demoAnswerProvider(question)
    }

    return demoAnswerProvider(question)
  }
}

export const chatAnswerProvider = createServerAnswerProvider({
  endpoint: import.meta.env.VITE_AI_PROXY_URL,
})

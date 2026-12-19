import { getDemoAnswer } from './demoAnswers.js'

// Static GitHub Pages builds use the local demo. A server deployment can inject
// a provider that calls its own authenticated backend endpoint.
export const demoAnswerProvider = async (question) => getDemoAnswer(question)

const REQUEST_TIMEOUT_MS = 25_000

export function createServerAnswerProvider({ endpoint }) {
  return async (question) => {
    if (!endpoint) return demoAnswerProvider(question)

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: question }),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      })
      if (!response.ok) throw new Error('Не удалось получить ответ от сервера.')
      const data = await response.json()
      if (typeof data.answer !== 'string' || !data.answer.trim()) {
        throw new Error('Сервер вернул ответ в неизвестном формате.')
      }
      return data.answer
    } catch {
      return demoAnswerProvider(question)
    }
  }
}

export const chatAnswerProvider = createServerAnswerProvider({
  endpoint: import.meta.env.VITE_AI_PROXY_URL,
})

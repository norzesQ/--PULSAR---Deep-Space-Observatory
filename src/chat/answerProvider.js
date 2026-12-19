import { getDemoAnswer } from './demoAnswers.js'

// Static GitHub Pages builds use the local demo. A server deployment can inject
// a provider that calls its own authenticated backend endpoint.
export const demoAnswerProvider = async (question) => getDemoAnswer(question)

export function createServerAnswerProvider({ endpoint = '/api/astro-chat' } = {}) {
  return async (question) => {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question }),
    })
    if (!response.ok) throw new Error('Не удалось получить ответ от сервера.')
    const data = await response.json()
    if (typeof data.answer !== 'string' || !data.answer.trim()) {
      throw new Error('Сервер вернул ответ в неизвестном формате.')
    }
    return data.answer
  }
}

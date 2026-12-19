import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { chatAnswerProvider } from '../chat/answerProvider.js'
import { useGlassSpotlight } from './useGlassSpotlight.js'

const suggestions = ['Что такое пульсар?', 'Почему пульсары мигают?', 'Что такое магнитар?', 'Как открыли пульсары?']
const welcome = { id: 'welcome', role: 'assistant', text: 'Привет! Я отвечаю на вопросы об астрофизике. Выберите тему или задайте вопрос.' }

export default function AiChat({ answerProvider = chatAnswerProvider }) {
  const [messages, setMessages] = useState([welcome])
  const [draft, setDraft] = useState('')
  const [pending, setPending] = useState(false)
  const [longWait, setLongWait] = useState(false)
  const [error, setError] = useState('')
  const reduceMotion = useReducedMotion()
  const spotlightRef = useGlassSpotlight()

  useEffect(() => {
    if (!pending) {
      setLongWait(false)
      return undefined
    }

    const timer = window.setTimeout(() => setLongWait(true), 4_000)
    return () => window.clearTimeout(timer)
  }, [pending])

  async function sendQuestion(value = draft) {
    const question = value.trim()
    if (!question || pending) return
    setDraft('')
    setError('')
    setMessages((current) => [...current, { id: `${Date.now()}-user`, role: 'user', text: question }])
    setPending(true)
    try {
      const answer = await answerProvider(question)
      setMessages((current) => [...current, { id: `${Date.now()}-assistant`, role: 'assistant', text: answer }])
    } catch (issue) {
      setError(issue instanceof Error ? issue.message : 'Не удалось получить ответ. Попробуйте ещё раз.')
    } finally {
      setPending(false)
    }
  }

  function clearChat() {
    setMessages([welcome])
    setDraft('')
    setError('')
  }

  return (
    <section id="ai-chat" aria-labelledby="ai-chat-title" className="relative z-10 border-t border-white/10 px-5 py-20 sm:px-10 sm:py-28 lg:px-20">
      <div className="mx-auto max-w-5xl">
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: reduceMotion ? 0 : .6 }} className="mb-8">
          <p className="mb-4 flex items-center gap-3 text-[.65rem] font-medium uppercase tracking-[.28em] text-cyan-100/75 sm:text-xs"><span className="h-px w-8 bg-cyan-200/60" />Лаборатория вопросов</p>
          <h2 id="ai-chat-title" className="text-4xl font-medium tracking-[-.05em] sm:text-6xl">Спроси астрофизика <span className="text-white/50">ИИ</span></h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/55">Краткие научно точные ответы об астрофизике. Если сервер ИИ недоступен, чат автоматически переключается на локальные ответы.</p>
        </motion.div>

        <div ref={spotlightRef} className="glass-spotlight relative overflow-hidden rounded-3xl border border-cyan-100/15 bg-[#0b0d19]/85 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,.06),0_0_55px_rgba(56,232,255,.09),0_0_100px_rgba(137,87,255,.08)] backdrop-blur-[10px] sm:p-7">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 size-80 rounded-full bg-cyan-300/[.08] blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-36 -left-20 size-72 rounded-full bg-violet-500/[.10] blur-3xl" />
          <div className="relative mb-4 flex items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div className="flex items-center gap-2 text-xs text-white/55"><span aria-hidden="true" className="size-2 rounded-full bg-cyan-300 shadow-[0_0_12px_#38E8FF]" />ИИ-чат</div>
            <button type="button" onClick={clearChat} className="rounded-lg px-3 py-2 text-xs text-white/55 transition hover:bg-white/[.06] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300" aria-label="Очистить переписку">Очистить переписку</button>
          </div>

          <div aria-label="Переписка с астрофизиком ИИ" className="relative max-h-[27rem] min-h-64 space-y-4 overflow-y-auto py-2" role="log" aria-live="polite" aria-relevant="additions">
            {messages.map((message) => <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[92%] rounded-2xl px-4 py-3 text-sm leading-7 sm:max-w-[82%] ${message.role === 'user' ? 'rounded-br-md border border-cyan-200/20 bg-cyan-300/[.11] text-cyan-50' : 'rounded-bl-md border border-white/[.08] bg-[#090b19]/75 text-white/75'}`}>
                <p className="mb-1 text-[.62rem] uppercase tracking-[.16em] text-white/35">{message.role === 'user' ? 'Вы' : 'Астрофизик ИИ'}</p>
                <p className="whitespace-pre-wrap">{message.text}</p>
              </div>
            </div>)}
          </div>

          <div className="sr-only" role="status" aria-live="polite">{pending ? (longWait ? 'Астрофизик анализирует данные' : 'Астрофизик ИИ готовит ответ') : ''}</div>
          {pending && <div className="mb-4 flex items-center gap-3 text-xs text-cyan-100/70" aria-hidden="true">
            <span className="flex gap-1">{[0, 1, 2].map((dot) => <motion.span key={dot} className="size-1.5 rounded-full bg-cyan-200" animate={reduceMotion ? undefined : { opacity: [.35, 1, .35], y: [0, -3, 0] }} transition={{ duration: .8, repeat: Infinity, delay: dot * .14 }} />)}</span>
            {longWait ? 'Астрофизик анализирует данные…' : 'Готовлю ответ'}
          </div>}
          {error && <p role="alert" className="mb-3 text-sm text-rose-200">{error}</p>}

          <div className="relative mb-4 flex flex-wrap gap-2" aria-label="Быстрые вопросы">
            {suggestions.map((question) => <button key={question} type="button" disabled={pending} onClick={() => sendQuestion(question)} className="rounded-full border border-white/10 bg-white/[.035] px-3 py-2 text-left text-xs text-white/60 transition hover:border-cyan-200/30 hover:text-cyan-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300 disabled:opacity-40">{question}</button>)}
          </div>

          <form onSubmit={(event) => { event.preventDefault(); sendQuestion() }} className="relative flex flex-col gap-2 sm:flex-row">
            <label htmlFor="ai-chat-input" className="sr-only">Ваш вопрос астрофизику ИИ</label>
            <input id="ai-chat-input" type="text" value={draft} onChange={(event) => setDraft(event.target.value)} disabled={pending} placeholder="Например, чем нейтронная звезда отличается от обычной?" className="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#080a16]/80 px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-cyan-200/50 focus:ring-2 focus:ring-cyan-300/10 disabled:opacity-50" />
            <button type="submit" disabled={pending || !draft.trim()} className="rounded-xl border border-cyan-200/25 bg-cyan-300/10 px-5 py-3 text-sm font-medium text-cyan-50 transition hover:bg-cyan-300/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 disabled:cursor-not-allowed disabled:opacity-40">Отправить</button>
          </form>
        </div>
      </div>
    </section>
  )
}

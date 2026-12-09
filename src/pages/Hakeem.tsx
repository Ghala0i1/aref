import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { HakeemCharacter, type Mood } from '../components/HakeemCharacter.tsx'
import {
  clearHakeemSession,
  matchOption,
  questions,
  saveHakeemSession,
  visibleQuestions,
  type AnswerValue,
  type Answers,
  type Question,
} from '../data/hakeem.ts'
import { useI18n } from '../i18n/LanguageProvider.tsx'

interface SpeechRec {
  lang: string
  interimResults: boolean
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onerror: (() => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
}

function speechCtor() {
  const host = window as unknown as {
    SpeechRecognition?: new () => SpeechRec
    webkitSpeechRecognition?: new () => SpeechRec
  }
  return host.SpeechRecognition ?? host.webkitSpeechRecognition ?? null
}

function answerLabel(question: Question, value: AnswerValue, lang: 'ar' | 'en') {
  if (question.kind === 'text') return typeof value === 'string' && value.trim() ? value : '—'
  const ids = Array.isArray(value) ? value : [value]
  const joiner = lang === 'ar' ? '، ' : ', '
  return ids.map((id) => question.options?.find((option) => option.id === id)?.label[lang] ?? id).join(joiner)
}

export function HakeemPage() {
  const { lang, m } = useI18n()
  const navigate = useNavigate()
  const [answers, setAnswers] = useState<Answers>({})
  const [cursor, setCursor] = useState(questions[0]?.id ?? 'symptom')
  const [thinking, setThinking] = useState(false)
  const [mood, setMood] = useState<Mood>('welcome')
  const [draft, setDraft] = useState('')
  const [picked, setPicked] = useState<string[]>([])
  const [voiceOn, setVoiceOn] = useState(false)
  const [voiceNote, setVoiceNote] = useState<string | null>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const timer = useRef<number | null>(null)
  const recRef = useRef<SpeechRec | null>(null)
  const voiceSupported = typeof window !== 'undefined' && speechCtor() !== null
  const visible = visibleQuestions(answers)
  const current = visible.find((question) => question.id === cursor) ?? visible[0]
  const answered = visible.filter((question) => answers[question.id] !== undefined)
  const waiting = Boolean(current && answers[current.id] === undefined && !thinking)
  const progress = visible.length === 0 ? 0 : Math.round((answered.length / visible.length) * 100)

  useEffect(() => {
    const id = window.setTimeout(() => setMood('listen'), 1700)
    return () => window.clearTimeout(id)
  }, [])

  useEffect(() => {
    setDraft('')
    setPicked([])
    setVoiceNote(null)
  }, [cursor])

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: 'smooth' })
  }, [answers, thinking, cursor, lang])

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current)
  }, [])

  function commit(id: string, value: AnswerValue) {
    const next = { ...answers, [id]: value }
    const index = questions.findIndex((question) => question.id === id)
    for (const question of questions.slice(index + 1)) delete next[question.id]
    const upcoming = visibleQuestions(next)
    const position = upcoming.findIndex((question) => question.id === id)
    const following = upcoming[position + 1]
    setAnswers(next)
    setThinking(true)
    setMood('think')
    if (timer.current) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      if (!following) {
        saveHakeemSession(next)
        navigate('/hakeem/result')
        return
      }
      setCursor(following.id)
      setThinking(false)
      setMood('talk')
      window.setTimeout(() => setMood('listen'), 1300)
    }, 780)
  }

  function back() {
    if (!current) return
    const position = visible.findIndex((question) => question.id === current.id)
    const previous = visible[position - 1]
    if (!previous) return
    const next = { ...answers }
    const start = questions.findIndex((question) => question.id === previous.id)
    for (const question of questions.slice(start)) delete next[question.id]
    setAnswers(next)
    setCursor(previous.id)
    setThinking(false)
    setMood('listen')
  }

  function restart() {
    if (timer.current) window.clearTimeout(timer.current)
    setAnswers({})
    setCursor(questions[0]?.id ?? 'symptom')
    setThinking(false)
    setMood('welcome')
    clearHakeemSession()
    window.setTimeout(() => setMood('listen'), 1700)
  }

  function toggle(id: string) {
    setPicked((currentList) => {
      if (id === 'none') return currentList.length === 1 && currentList[0] === 'none' ? [] : ['none']
      const rest = currentList.filter((item) => item !== 'none' && item !== id)
      return currentList.includes(id) ? rest : [...rest, id]
    })
  }

  function hear() {
    if (recRef.current) {
      recRef.current.stop()
      recRef.current = null
      setVoiceOn(false)
      return
    }
    const Ctor = speechCtor()
    if (!Ctor || !current) return
    const rec = new Ctor()
    recRef.current = rec
    rec.lang = lang === 'ar' ? 'ar-SA' : 'en-US'
    rec.interimResults = false
    rec.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript ?? ''
      recRef.current = null
      setVoiceOn(false)
      if (current.kind === 'text') {
        setDraft(transcript)
        return
      }
      const matched = current.options ? matchOption(transcript, current.options) : undefined
      if (!matched) {
        setVoiceNote(m.hakeem.voiceNoMatch)
        return
      }
      if (current.kind === 'single') commit(current.id, matched.id)
      else toggle(matched.id)
    }
    rec.onerror = () => {
      recRef.current = null
      setVoiceOn(false)
    }
    rec.onend = () => {
      recRef.current = null
      setVoiceOn(false)
    }
    setVoiceNote(null)
    setVoiceOn(true)
    rec.start()
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-5 px-4 py-8 lg:grid-cols-[300px_1fr]">
      <aside className="h-fit lg:sticky lg:top-28">
        <div className="soft-card px-4 py-6">
          <HakeemCharacter mood={mood} caption={m.hakeem.moods[mood]} />
          <h1 className="mt-4 text-center text-2xl font-bold">{m.hakeem.title}</h1>
          <p className="mt-2 text-center text-sm leading-7 text-ink-soft">{m.hakeem.localNote}</p>
        </div>
      </aside>

      <section className="soft-card flex min-h-[680px] flex-col p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-bold text-pharma">
            {m.hakeem.question} {Math.min(visible.length, answered.length + (waiting ? 1 : 0))} {m.hakeem.of} {visible.length}
          </p>
          <div className="flex gap-2">
            <button type="button" onClick={back} disabled={!current || visible[0]?.id === current.id} className="min-h-11 rounded-2xl border border-line px-4 text-sm font-bold disabled:opacity-40">
              {m.hakeem.back}
            </button>
            <button type="button" onClick={restart} className="min-h-11 rounded-2xl border border-line px-4 text-sm font-bold">
              {m.hakeem.restart}
            </button>
          </div>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-mist">
          <div className="h-full rounded-full bg-pharma transition-all" style={{ width: `${progress}%` }} />
        </div>

        <div ref={scroller} className="mt-5 flex-1 space-y-3 overflow-y-auto pe-1">
          {answered.map((question) => (
            <div key={question.id} className="space-y-3">
              <p className="max-w-[90%] rounded-3xl rounded-ss-md bg-mist px-4 py-3 leading-8">{question.prompt[lang]}</p>
              <p className="ms-auto max-w-[90%] rounded-3xl rounded-ee-md bg-pharma px-4 py-3 leading-8 text-white">
                {answerLabel(question, answers[question.id] ?? '', lang)}
              </p>
            </div>
          ))}
          {waiting && current && <p className="max-w-[90%] rounded-3xl rounded-ss-md bg-white px-4 py-3 leading-8 shadow-[0_8px_24px_rgba(0,80,60,0.05)] ring-1 ring-line">{current.prompt[lang]}</p>}
          {thinking && (
            <p className="inline-flex items-center gap-2 rounded-full bg-pharma-light px-4 py-2 text-sm font-semibold text-pharma-dark">
              <span className="typing-dot h-2 w-2 rounded-full bg-pharma" />
              {m.hakeem.typing}
            </p>
          )}
        </div>

        {waiting && current?.kind === 'single' && (
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {current.options?.map((option) => (
              <button key={option.id} type="button" onClick={() => commit(current.id, option.id)} className="press min-h-12 rounded-2xl border border-line bg-white px-4 text-start font-semibold hover:border-pharma hover:bg-pharma-mist">
                {option.label[lang]}
              </button>
            ))}
          </div>
        )}

        {waiting && current?.kind === 'multi' && (
          <div className="mt-4">
            <div className="grid gap-2 sm:grid-cols-2">
              {current.options?.map((option) => {
                const on = picked.includes(option.id)
                return (
                  <button key={option.id} type="button" onClick={() => toggle(option.id)} aria-pressed={on} className={`min-h-12 rounded-2xl border px-4 text-start font-semibold ${on ? 'border-pharma bg-pharma text-white' : 'border-line bg-white'}`}>
                    {option.label[lang]}
                  </button>
                )
              })}
            </div>
            <button type="button" disabled={picked.length === 0} onClick={() => commit(current.id, picked)} className="mt-3 min-h-12 rounded-2xl bg-pharma px-5 font-bold text-white disabled:opacity-40">
              {m.common.continue}
            </button>
          </div>
        )}

        {waiting && current?.kind === 'text' && (
          <form
            className="mt-4 flex flex-col gap-2 sm:flex-row"
            onSubmit={(event) => {
              event.preventDefault()
              if (draft.trim()) commit(current.id, draft.trim())
            }}
          >
            <input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder={current.placeholder?.[lang] ?? m.hakeem.placeholder}
              className="min-h-12 flex-1 rounded-2xl border border-line px-4"
            />
            <button type="submit" className="min-h-12 rounded-2xl bg-pharma px-5 font-bold text-white">
              {m.hakeem.send}
            </button>
            <button type="button" onClick={() => commit(current.id, '—')} className="min-h-12 rounded-2xl border border-line px-4 font-bold">
              {m.common.skip}
            </button>
          </form>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-3">
          {voiceSupported ? (
            <button type="button" onClick={hear} className={`min-h-11 rounded-full px-4 text-sm font-bold ${voiceOn ? 'bg-alert text-white' : 'bg-mist text-pharma-dark'}`}>
              {voiceOn ? m.hakeem.voiceStop : m.hakeem.voice}
            </button>
          ) : (
            <p className="text-sm text-ink-soft">{m.hakeem.voiceUnsupported}</p>
          )}
          {voiceSupported && <p className="text-sm text-ink-soft">{m.hakeem.voiceHint}</p>}
          {voiceNote && <p className="text-sm font-semibold text-warn">{voiceNote}</p>}
        </div>
      </section>
    </div>
  )
}

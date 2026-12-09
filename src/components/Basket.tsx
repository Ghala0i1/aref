import { useState } from 'react'
import { Link } from 'react-router-dom'
import { findMedication } from '../data/medications.ts'
import type { Severity } from '../data/interactions.ts'
import { useWasfati } from '../context/WasfatiProvider.tsx'
import { useI18n } from '../i18n/LanguageProvider.tsx'

const tone: Record<Severity, string> = {
  high: 'border-alert/30 bg-alert-soft text-alert',
  moderate: 'border-warn/20 bg-warn-soft text-warn',
  low: 'border-pharma/20 bg-pharma-light text-pharma-deep',
  none: 'border-line bg-mist text-ink-soft',
}

export function Basket() {
  const { lang, m } = useI18n()
  const { ids, activeId, remove, check, checked, results } = useWasfati()
  const [pending, setPending] = useState(false)

  function runCheck() {
    setPending(true)
    window.setTimeout(() => {
      check()
      setPending(false)
    }, 700)
  }

  return (
    <aside className="soft-card p-5 sm:p-6">
      <h2 className="text-xl font-bold">{m.wasfati.basket}</h2>
      {ids.length === 0 ? (
        <p className="mt-3 text-ink-soft">{m.wasfati.emptyBasket}</p>
      ) : (
        <ul className="mt-4 space-y-2">
          {ids.map((id) => {
            const drug = findMedication(id)
            if (!drug) return null
            const active = id === activeId
            return (
              <li key={id} className={`flex items-center gap-3 rounded-2xl border px-3 py-3 ${active ? 'border-pharma bg-pharma-mist' : 'border-line'}`}>
                <Link to={`/wasfati/result/${id}`} className="min-w-0 flex-1">
                  <span className="block font-bold">{drug.trade[lang]}</span>
                  <span className="block text-sm text-ink-soft">{drug.scientific[lang]}</span>
                </Link>
                <button type="button" onClick={() => remove(id)} className="min-h-10 rounded-xl px-3 text-sm font-semibold text-alert">
                  {m.common.remove}
                </button>
              </li>
            )
          })}
        </ul>
      )}
      {ids.length === 1 && <p className="mt-4 text-sm text-ink-soft">{m.wasfati.needSecond}</p>}
      {ids.length >= 2 && (
        <button type="button" onClick={runCheck} className="press mt-4 min-h-12 w-full rounded-2xl bg-pharma px-4 font-bold text-white hover:bg-pharma-dark">
          {m.wasfati.check}
        </button>
      )}
      {pending && <p className="mt-4 text-sm font-semibold text-pharma-dark">{m.wasfati.checking}</p>}
      {checked && results.length > 0 && (
        <div className="mt-5 space-y-3">
          <h3 className="font-bold">{m.wasfati.interactionTitle}</h3>
          <p className="text-sm leading-7 text-ink-soft">{m.wasfati.notCertified}</p>
          {results.map((item) => {
            const first = findMedication(item.a)
            const second = findMedication(item.b)
            if (!first || !second) return null
            return (
              <article key={`${item.a}-${item.b}`} className={`rounded-2xl border p-4 ${tone[item.severity]}`}>
                <p className="text-sm font-semibold">
                  {m.wasfati.drug1}: {first.trade[lang]}
                </p>
                <p className="text-sm font-semibold">
                  {m.wasfati.drug2}: {second.trade[lang]}
                </p>
                <p className="mt-2 text-sm">
                  {m.wasfati.level}: {m.wasfati.severity[item.severity]}
                </p>
                <p className="mt-2 text-sm leading-7">
                  {m.wasfati.reason}: {item.reason[lang]}
                </p>
                <p className="mt-2 text-sm leading-7 font-semibold">
                  {m.wasfati.advice}: {item.recommendation[lang]}
                </p>
              </article>
            )
          })}
        </div>
      )}
    </aside>
  )
}

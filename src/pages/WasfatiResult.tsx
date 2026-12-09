import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Basket } from '../components/Basket.tsx'
import { findMedication, type Medication } from '../data/medications.ts'
import { useWasfati } from '../context/WasfatiProvider.tsx'
import { useI18n } from '../i18n/LanguageProvider.tsx'

const fields = ['trade', 'scientific', 'active', 'uses', 'age', 'dose', 'how', 'side', 'warnings', 'storage'] as const

function valueOf(drug: Medication, field: (typeof fields)[number]) {
  if (field === 'how') return drug.howToUse
  if (field === 'side') return drug.sideEffects
  return drug[field]
}

export function WasfatiResultPage() {
  const { drugId } = useParams()
  const { lang, m } = useI18n()
  const { add, activeId } = useWasfati()
  const id = drugId || activeId || ''
  const drug = findMedication(id)

  useEffect(() => {
    if (drugId && findMedication(drugId)) add(drugId)
  }, [add, drugId])

  if (!drug) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="text-3xl font-bold">{m.wasfati.missing}</h1>
        <Link to="/wasfati" className="mt-6 inline-flex min-h-12 items-center rounded-2xl bg-pharma px-5 font-bold text-white">
          {m.wasfati.addAnother}
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-5 px-4 py-10 lg:grid-cols-[1.15fr_0.85fr]">
      <article className="soft-card p-6 sm:p-8">
        <p className="text-sm font-bold text-pharma">{m.wasfati.resultKicker}</p>
        <h1 className="mt-2 text-4xl font-bold">{drug.trade[lang]}</h1>
        <p className="mt-1 text-lg text-ink-soft">{drug.scientific[lang]}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-pharma-light px-3 py-1 text-sm font-semibold text-pharma-dark">{drug.form[lang]}</span>
          <span className="rounded-full bg-mist px-3 py-1 font-mono text-sm text-ink-soft">{drug.barcode}</span>
        </div>
        <p className="mt-4 rounded-2xl bg-pharma-light px-4 py-3 text-sm leading-7 text-pharma-deep">{m.wasfati.demoNote}</p>
        <dl className="mt-6 divide-y divide-line">
          {fields.map((field) => (
            <div key={field} className="grid gap-1 py-4 sm:grid-cols-[180px_1fr]">
              <dt className="font-bold text-pharma-dark">{m.wasfati.fields[field]}</dt>
              <dd className="leading-8 text-ink">{valueOf(drug, field)[lang]}</dd>
            </div>
          ))}
        </dl>
        <Link to="/wasfati" className="inline-flex min-h-12 items-center rounded-2xl bg-pharma px-5 font-bold text-white">
          {m.wasfati.addAnother}
        </Link>
      </article>
      <Basket />
    </div>
  )
}

import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PlacePicker } from '../components/PlacePicker.tsx'
import { clearHakeemSession, evaluateHakeem, loadHakeemSession } from '../data/hakeem.ts'
import { findDoctor, findPlace, mapsUrl } from '../data/places.ts'
import { useI18n } from '../i18n/LanguageProvider.tsx'

export function HakeemResultPage() {
  const { lang, m } = useI18n()
  const navigate = useNavigate()
  const answers = useMemo(() => loadHakeemSession(), [])
  const outcome = useMemo(() => (answers ? evaluateHakeem(answers) : null), [answers])
  const [open, setOpen] = useState(false)
  const [placeId, setPlaceId] = useState<string | null>(null)
  const [doctorId, setDoctorId] = useState<string | null>(null)
  const [reference] = useState(() => `AREF-DEMO-${Math.floor(1000 + Math.random() * 9000)}`)
  const today = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-SA' : 'en-GB', { dateStyle: 'long' }).format(new Date())

  if (!outcome) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="text-3xl font-bold">{m.hakeem.empty}</h1>
        <Link to="/hakeem" className="mt-6 inline-flex min-h-12 items-center rounded-2xl bg-pharma px-5 font-bold text-white">
          {m.hakeem.start}
        </Link>
      </div>
    )
  }

  const urgent = outcome.track === 'emergency'
  const banner = urgent ? 'bg-alert text-white' : outcome.urgency === 'soon' ? 'bg-warn-soft text-warn' : 'bg-pharma-light text-pharma-deep'

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <p className="text-sm font-bold text-pharma">{m.common.demo}</p>
      <h1 className="mt-2 text-4xl font-bold">{m.hakeem.resultTitle}</h1>
      <div className={`mt-6 rounded-[28px] px-6 py-5 ${banner}`}>
        <p className="text-sm font-bold">{m.hakeem.urgency}</p>
        <p className="mt-1 text-2xl font-bold">{m.hakeem.urgencyLabels[outcome.urgency]}</p>
        {urgent && <p className="mt-2 leading-8">{m.hakeem.emergencyBanner}</p>}
      </div>

      <div className="mt-5 grid gap-4">
        <section className="soft-card p-6">
          <h2 className="text-xl font-bold">{m.hakeem.summary}</h2>
          <dl className="mt-3 divide-y divide-line">
            {outcome.summary.map((row) => (
              <div key={row.label[lang]} className="grid gap-1 py-3 sm:grid-cols-[180px_1fr]">
                <dt className="font-bold text-pharma-dark">{row.label[lang]}</dt>
                <dd>{row.value[lang]}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="soft-card p-6">
          <h2 className="text-xl font-bold">{m.hakeem.guidance}</h2>
          <p className="mt-2 text-lg font-semibold">{m.hakeem.trackLabels[outcome.track]}</p>
          <p className="mt-4 text-sm font-bold text-ink-soft">{m.hakeem.department}</p>
          <p className="text-2xl font-bold text-pharma-dark">{outcome.department[lang]}</p>
          <p className="mt-4 text-sm font-bold text-ink-soft">{m.hakeem.why}</p>
          <p className="leading-8">{outcome.rationale[lang]}</p>
        </section>
        <section className="soft-card p-6">
          <h2 className="text-xl font-bold">{m.hakeem.tests}</h2>
          <ul className="mt-3 list-disc space-y-2 ps-5 leading-8">
            {outcome.tests.map((test) => (
              <li key={test[lang]}>{test[lang]}</li>
            ))}
          </ul>
        </section>
        <section className="soft-card p-6">
          <h2 className="text-xl font-bold">{m.hakeem.next}</h2>
          <p className="mt-2 leading-8">{outcome.next[lang]}</p>
        </section>
        <PlacePicker placeId={placeId} doctorId={doctorId} onPlace={setPlaceId} onDoctor={setDoctorId} />
        <aside className={`rounded-2xl px-4 py-3 text-sm leading-7 ${urgent ? 'bg-alert-soft text-alert' : 'bg-pharma-light text-pharma-deep'}`}>
          {m.hakeem.disclaimer}
        </aside>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={() => setOpen(true)} className="min-h-12 rounded-2xl bg-pharma px-5 font-bold text-white">
            {m.hakeem.print}
          </button>
          <button
            type="button"
            onClick={() => {
              clearHakeemSession()
              navigate('/hakeem')
            }}
            className="min-h-12 rounded-2xl border border-line px-5 font-bold"
          >
            {m.hakeem.restart}
          </button>
        </div>
      </div>

      {open && (
        <div className="no-print fixed inset-0 z-50 overflow-y-auto bg-ink/40 px-4 py-8">
          <div className="mx-auto max-w-3xl">
            <article className="print-sheet rounded-[28px] bg-white p-8 shadow-2xl">
              <div className="h-2 rounded-full bg-pharma" />
              <p className="mt-6 text-sm font-bold text-pharma">{m.brand}</p>
              <h2 className="mt-1 text-3xl font-bold">{m.hakeem.printTitle}</h2>
              <p className="mt-2 text-sm text-ink-soft">{m.hakeem.sheet.kicker}</p>
              <div className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <p>
                  <span className="font-bold">{m.hakeem.sheet.ref}: </span>
                  {reference}
                </p>
                <p>
                  <span className="font-bold">{m.hakeem.sheet.date}: </span>
                  {today}
                </p>
              </div>
              <h3 className="mt-6 font-bold">{m.hakeem.summary}</h3>
              <ul className="mt-2 space-y-1">
                {outcome.summary.map((row) => (
                  <li key={row.label.en}>
                    <span className="font-semibold">{row.label[lang]}: </span>
                    {row.value[lang]}
                  </li>
                ))}
              </ul>
              <h3 className="mt-5 font-bold">{m.hakeem.urgency}</h3>
              <p>{m.hakeem.urgencyLabels[outcome.urgency]}</p>
              <h3 className="mt-5 font-bold">{m.hakeem.department}</h3>
              <p>{outcome.department[lang]}</p>
              <h3 className="mt-5 font-bold">{m.hakeem.tests}</h3>
              <ul className="mt-1 list-disc ps-5">
                {outcome.tests.map((test) => (
                  <li key={test.en}>{test[lang]}</li>
                ))}
              </ul>
              <h3 className="mt-5 font-bold">{m.hakeem.next}</h3>
              <p>{outcome.next[lang]}</p>
              {findPlace(placeId) && findDoctor(placeId, doctorId) && (
                <>
                  <h3 className="mt-5 font-bold">{m.hakeem.place.title}</h3>
                  <p>
                    {findPlace(placeId)?.name[lang]} — {findDoctor(placeId, doctorId)?.name[lang]}
                  </p>
                  <p>{m.hakeem.place.referral.replace('{name}', findPlace(placeId)?.name[lang] ?? '')}</p>
                  <p>{mapsUrl(findPlace(placeId)!)}</p>
                </>
              )}
              <p className="mt-6 border-t border-line pt-4 text-sm leading-7">{m.hakeem.disclaimer}</p>
              <p className="mt-2 text-sm text-ink-soft">{m.hakeem.sheet.note}</p>
            </article>
            <div className="no-print mt-4 flex gap-3">
              <button type="button" onClick={() => window.print()} className="min-h-12 rounded-2xl bg-pharma-dark px-5 font-bold text-white">
                {m.common.print}
              </button>
              <button type="button" onClick={() => setOpen(false)} className="min-h-12 rounded-2xl bg-white px-5 font-bold">
                {m.hakeem.printClose}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

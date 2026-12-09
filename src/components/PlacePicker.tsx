import { useMemo, useState } from 'react'
import { doctorsFor, findDoctor, findPlace, mapsUrl, places, type PlaceKind } from '../data/places.ts'
import { normalize } from '../data/medications.ts'
import { useI18n } from '../i18n/LanguageProvider.tsx'

type Filter = 'all' | PlaceKind

export function PlacePicker({
  placeId,
  doctorId,
  onPlace,
  onDoctor,
}: {
  placeId: string | null
  doctorId: string | null
  onPlace: (id: string | null) => void
  onDoctor: (id: string | null) => void
}) {
  const { lang, m } = useI18n()
  const copy = m.hakeem.place
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  const place = findPlace(placeId)
  const doctor = findDoctor(placeId, doctorId)
  const doctors = place ? doctorsFor(place.id) : []

  const results = useMemo(() => {
    const q = normalize(query)
    return places.filter((item) => {
      if (filter !== 'all' && item.kind !== filter) return false
      if (!q) return true
      const hay = normalize(`${item.name.ar} ${item.name.en} ${item.district.ar} ${item.district.en}`)
      return hay.includes(q)
    })
  }, [filter, query])

  const filters: Filter[] = ['all', 'hospital', 'center']

  return (
    <section className="soft-card p-6">
      <h2 className="text-2xl font-bold">{copy.title}</h2>
      {place ? (
        <div className="mt-4">
          <div className="flex flex-wrap items-start justify-between gap-3 rounded-2xl bg-pharma-light px-4 py-4">
            <div>
              <p className="text-sm font-bold text-pharma-dark">{place.kind === 'hospital' ? copy.hospital : copy.center}</p>
              <p className="text-xl font-bold">{place.name[lang]}</p>
              <p className="text-sm text-ink-soft">{place.district[lang]}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                onPlace(null)
                onDoctor(null)
              }}
              className="min-h-11 rounded-2xl bg-white px-4 font-bold text-pharma-dark"
            >
              {copy.changePlace}
            </button>
          </div>

          <h3 className="mt-5 text-lg font-bold">{copy.doctorsTitle}</h3>
          <p className="mt-1 text-sm text-ink-soft">{copy.demoNames}</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {doctors.map((item) => {
              const selected = item.id === doctorId
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onDoctor(item.id)}
                  className={`rounded-2xl border px-4 py-4 text-start ${selected ? 'border-pharma bg-pharma text-white' : 'border-line bg-white'}`}
                >
                  <span className="block font-bold">{item.name[lang]}</span>
                  <span className={`mt-1 block text-sm ${selected ? 'text-white/90' : 'text-ink-soft'}`}>{copy.gp}</span>
                </button>
              )
            })}
          </div>

          {doctor && (
            <div className="mt-5 rounded-[28px] bg-pharma-deep px-5 py-5 text-white">
              <p className="text-2xl font-bold leading-10">{copy.referral.replace('{name}', place.name[lang])}</p>
              <a
                href={mapsUrl(place)}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex min-h-12 items-center rounded-2xl bg-white px-5 font-bold text-pharma-deep"
              >
                {copy.openMap}
              </a>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-4">
          <label className="block text-sm font-bold text-ink-soft" htmlFor="place-search">
            {copy.search}
          </label>
          <input
            id="place-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={copy.search}
            className="mt-2 min-h-12 w-full rounded-2xl border border-line bg-white px-4"
          />
          <div className="mt-3 flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`min-h-10 rounded-full px-4 text-sm font-bold ${filter === item ? 'bg-pharma text-white' : 'bg-mist text-ink'}`}
              >
                {item === 'all' ? copy.all : item === 'hospital' ? copy.hospitals : copy.centers}
              </button>
            ))}
          </div>
          <div className="mt-4 max-h-80 space-y-2 overflow-y-auto pe-1">
            {results.length === 0 && <p className="text-ink-soft">{copy.empty}</p>}
            {results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onPlace(item.id)}
                className="flex w-full items-center justify-between gap-3 rounded-2xl border border-line px-4 py-3 text-start hover:border-pharma"
              >
                <span>
                  <span className="block font-bold">{item.name[lang]}</span>
                  <span className="text-sm text-ink-soft">{item.district[lang]}</span>
                </span>
                <span className="shrink-0 rounded-full bg-pharma-light px-3 py-1 text-xs font-bold text-pharma-dark">
                  {item.kind === 'hospital' ? copy.hospital : copy.center}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

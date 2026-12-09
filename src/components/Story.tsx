import { useEffect, useState } from 'react'
import type { IconName } from './Icons.tsx'
import { Icon, IconBadge } from './Icons.tsx'
import { useI18n } from '../i18n/LanguageProvider.tsx'

const featureIcons: IconName[] = ['spark', 'pill', 'interaction', 'bot', 'clinic', 'languages', 'elder', 'chat']
const problemIcons: IconName[] = ['pill', 'interaction', 'clinic', 'chat']
const solutionIcons: IconName[] = ['pill', 'shield', 'bot', 'route', 'languages']
const valueIcons: IconName[] = ['value', 'idea', 'ready']

export function WhatIs() {
  const { m } = useI18n()
  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <div className="soft-card grid items-center gap-8 p-8 md:grid-cols-[1.4fr_0.8fr] md:p-10">
        <div>
          <h2 className="text-3xl font-bold text-ink">{m.home.whatTitle}</h2>
          <p className="mt-4 text-lg leading-8 text-ink-soft">{m.home.whatText}</p>
        </div>
        <div className="rounded-[24px] bg-pharma-mist p-6 text-pharma-deep">
          <p className="text-2xl font-bold leading-10">{m.home.tagline}</p>
        </div>
      </div>
    </section>
  )
}

export function Problems() {
  const { m } = useI18n()
  return (
    <section className="mx-auto max-w-6xl px-4 py-6">
      <h2 className="text-3xl font-bold">{m.home.problemTitle}</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {m.problems.map((item, index) => (
          <article key={item.title} className="soft-card flex gap-4 p-6">
            <IconBadge name={problemIcons[index] ?? 'alert'} />
            <div>
              <h3 className="text-lg font-bold">{item.title}</h3>
              <p className="mt-1 text-ink-soft">{item.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Solutions() {
  const { m } = useI18n()
  return (
    <section className="mx-auto max-w-6xl px-4 py-6">
      <h2 className="text-3xl font-bold">{m.home.solutionTitle}</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {m.solutions.map((item, index) => (
          <article key={item.title} className="soft-card p-5">
            <IconBadge name={solutionIcons[index] ?? 'spark'} />
            <h3 className="mt-4 font-bold">{item.title}</h3>
            <p className="mt-2 text-sm leading-7 text-ink-soft">{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Features() {
  const { m } = useI18n()
  return (
    <section className="mx-auto max-w-6xl px-4 py-6">
      <h2 className="text-3xl font-bold">{m.home.featuresTitle}</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {m.features.map((item, index) => (
          <article key={item.title} className="press soft-card p-5">
            <IconBadge name={featureIcons[index] ?? 'spark'} />
            <h3 className="mt-4 text-lg font-bold leading-7">{item.title}</h3>
            <p className="mt-2 text-sm leading-7 text-ink-soft">{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Journey() {
  const { m } = useI18n()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const id = window.setInterval(() => {
      setActive((current) => (current + 1) % m.journey.length)
    }, 3200)
    return () => window.clearInterval(id)
  }, [m.journey.length, paused])

  const current = m.journey[active] ?? m.journey[0]

  return (
    <section className="mx-auto max-w-6xl px-4 py-6" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <h2 className="text-3xl font-bold">{m.home.journeyTitle}</h2>
      <p className="mt-2 text-ink-soft">{m.home.journeyHint}</p>
      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-stretch">
        {m.journey.map((step, index) => (
          <div key={step.title} className="flex flex-1 items-center gap-3">
            <button
              type="button"
              onClick={() => setActive(index)}
              className={`press min-h-24 w-full rounded-[24px] border px-4 py-4 text-start ${
                active === index ? 'border-pharma bg-pharma text-white shadow-[0_12px_30px_rgba(0,143,101,0.25)]' : 'border-line bg-white text-ink'
              }`}
            >
              <span className={`text-xs font-bold ${active === index ? 'text-white/80' : 'text-pharma'}`}>0{index + 1}</span>
              <span className="mt-1 block font-bold leading-6">{step.title}</span>
            </button>
            {index < m.journey.length - 1 && (
              <Icon name="route" className="hidden h-5 w-5 shrink-0 text-pharma rtl:rotate-180 lg:block" />
            )}
          </div>
        ))}
      </div>
      {current && <div className="soft-card mt-4 px-6 py-5 text-lg text-pharma-deep">{current.text}</div>}
    </section>
  )
}

export function Values() {
  const { m } = useI18n()
  return (
    <section className="mx-auto max-w-6xl px-4 py-6">
      <h2 className="text-3xl font-bold">{m.home.valueTitle}</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {m.values.map((item, index) => (
          <article key={item.title} className="soft-card overflow-hidden">
            <div className="h-1.5 bg-gradient-to-l from-pharma-light via-pharma to-pharma-dark" />
            <div className="p-6">
              <IconBadge name={valueIcons[index] ?? 'idea'} />
              <p className="mt-4 text-sm font-semibold text-pharma">{item.key}</p>
              <h3 className="text-2xl font-bold">{item.title}</h3>
              <p className="mt-3 leading-8 text-ink-soft">{item.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

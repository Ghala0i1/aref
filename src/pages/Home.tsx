import { Link } from 'react-router-dom'
import { HeroVisual } from '../components/HeroVisual.tsx'
import { Icon } from '../components/Icons.tsx'
import { Features, Journey, Problems, Solutions, Values, WhatIs } from '../components/Story.tsx'
import { useI18n } from '../i18n/LanguageProvider.tsx'

export function HomePage() {
  const { m } = useI18n()

  return (
    <div>
      <section className="hero-bg">
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:pt-16">
          <div>
            <p className="text-sm font-bold tracking-wide text-pharma">{m.home.eyebrow}</p>
            <h1 className="mt-3 text-4xl font-bold leading-[1.35] text-ink sm:text-5xl lg:text-[3.4rem]">{m.home.title}</h1>
            <p className="mt-4 max-w-xl text-xl leading-9 text-ink-soft">{m.home.subtitle}</p>
          </div>
          <HeroVisual />
        </div>

        <div className="mx-auto grid max-w-6xl gap-5 px-4 pb-6 md:grid-cols-2">
          <Link to="/wasfati" className="press soft-card group block p-7 sm:p-8">
            <span className="grid h-16 w-16 place-items-center rounded-3xl bg-pharma-light text-pharma-dark">
              <Icon name="pill" className="h-8 w-8" />
            </span>
            <p className="mt-6 text-sm font-bold text-pharma">{m.home.wasfatiEn}</p>
            <h2 className="mt-1 text-3xl font-bold">{m.home.wasfatiKicker}</h2>
            <p className="mt-3 text-lg leading-8 text-ink-soft">{m.home.wasfatiText}</p>
            <span className="mt-6 inline-flex min-h-12 items-center rounded-2xl bg-pharma px-5 font-bold text-white group-hover:bg-pharma-dark">
              {m.home.wasfatiCta}
            </span>
          </Link>
          <Link to="/hakeem" className="press soft-card group block p-7 sm:p-8">
            <span className="grid h-16 w-16 place-items-center rounded-3xl bg-pharma text-white">
              <Icon name="bot" className="h-8 w-8" />
            </span>
            <p className="mt-6 text-sm font-bold text-pharma">{m.home.hakeemEn}</p>
            <h2 className="mt-1 text-3xl font-bold">{m.home.hakeemKicker}</h2>
            <p className="mt-3 text-lg leading-8 text-ink-soft">{m.home.hakeemText}</p>
            <span className="mt-6 inline-flex min-h-12 items-center rounded-2xl bg-pharma-dark px-5 font-bold text-white">
              {m.home.hakeemCta}
            </span>
          </Link>
        </div>
        <p className="px-4 pb-14 text-center text-2xl font-bold text-pharma-deep sm:text-3xl">{m.home.tagline}</p>
      </section>

      <WhatIs />
      <Problems />
      <Solutions />
      <Features />
      <Journey />
      <Values />

      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="rounded-[28px] bg-pharma-deep px-6 py-10 text-white sm:px-10">
          <h2 className="text-3xl font-bold">{m.home.readyTitle}</h2>
          <p className="mt-3 max-w-2xl text-lg leading-8 text-white/85">{m.home.readyText}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/wasfati" className="inline-flex min-h-12 items-center rounded-2xl bg-white px-5 font-bold text-pharma-dark">
              {m.home.wasfatiCta}
            </Link>
            <Link to="/hakeem" className="inline-flex min-h-12 items-center rounded-2xl border border-white/40 px-5 font-bold text-white">
              {m.home.hakeemCta}
            </Link>
          </div>
          <p className="mt-6 text-sm leading-7 text-white/75">{m.home.safety}</p>
        </div>
      </section>
    </div>
  )
}

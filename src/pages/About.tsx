import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Problems, Solutions, Values, WhatIs } from '../components/Story.tsx'
import { useI18n } from '../i18n/LanguageProvider.tsx'

const portraits = ['/team/ghala.jpg', '/team/lujain.jpg', '/team/anfal.jpg', '/team/najwa.jpg']

function Portrait({ src, name }: { src: string; name: string }) {
  const [ready, setReady] = useState(false)
  const initial = name.trim().charAt(0)

  return (
    <div className="relative aspect-[4/5] overflow-hidden bg-pharma-light">
      <div className={`grid h-full place-items-center text-5xl font-bold text-pharma ${ready ? 'hidden' : ''}`} aria-hidden="true">
        {initial}
      </div>
      <img
        src={src}
        alt=""
        className={`absolute inset-0 h-full w-full object-cover ${ready ? 'opacity-100' : 'opacity-0'}`}
        onLoad={() => setReady(true)}
        onError={() => setReady(false)}
      />
    </div>
  )
}

const logos = [
  { src: '/logos/university.jpg', name: 'university' },
  { src: '/logos/club.jpg', name: 'club' },
  { src: '/logos/ai.jpg', name: 'ai' },
] as const

export function AboutPage() {
  const { m } = useI18n()

  return (
    <div className="pt-8">
      <section className="mx-auto max-w-6xl px-4">
        <p className="text-sm font-bold text-pharma">{m.about.eyebrow}</p>
        <h1 className="mt-2 text-4xl font-bold sm:text-5xl">{m.about.title}</h1>
        <p className="mt-4 max-w-3xl text-xl leading-9 text-ink-soft">{m.about.lead}</p>
      </section>
      <WhatIs />
      <Problems />
      <Solutions />
      <Values />
      <section className="mx-auto max-w-6xl px-4 py-6">
        <h2 className="text-3xl font-bold">{m.about.privacyTitle}</h2>
        <ul className="mt-5 grid gap-3">
          {m.about.privacy.map((item) => (
            <li key={item} className="soft-card px-5 py-4 leading-8 text-ink">
              {item}
            </li>
          ))}
        </ul>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-6">
        <h2 className="text-3xl font-bold">{m.about.partnersTitle}</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {logos.map((logo) => (
            <figure key={logo.name} className="soft-card flex h-44 flex-col items-center justify-center p-5">
              <img src={logo.src} alt={m.logos[logo.name]} className="max-h-24 w-auto max-w-full object-contain" />
              <figcaption className="mt-3 text-center text-sm font-semibold text-ink-soft">{m.partners[logo.name]}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-6">
        <h2 className="text-3xl font-bold">{m.about.teamTitle}</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {m.about.team.map((person, index) => (
            <article key={person.name} className="soft-card overflow-hidden">
              <Portrait src={portraits[index] ?? ''} name={person.name} />
              <div className="p-5">
                <h3 className="text-xl font-bold leading-8">{person.name}</h3>
                <p className="mt-1 leading-7 text-pharma-dark">{person.role}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="mx-auto flex max-w-6xl flex-wrap gap-3 px-4 py-8">
        <Link to="/wasfati" className="inline-flex min-h-12 items-center rounded-2xl bg-pharma px-5 font-bold text-white">
          {m.home.wasfatiCta}
        </Link>
        <Link to="/hakeem" className="inline-flex min-h-12 items-center rounded-2xl border border-line bg-white px-5 font-bold text-pharma-dark">
          {m.home.hakeemCta}
        </Link>
      </section>
    </div>
  )
}

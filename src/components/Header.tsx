import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useI18n } from '../i18n/LanguageProvider.tsx'

const links = [
  { to: '/', key: 'home' },
  { to: '/wasfati', key: 'wasfati' },
  { to: '/hakeem', key: 'hakeem' },
  { to: '/about', key: 'about' },
] as const

function itemClass(active: boolean) {
  return `rounded-full px-4 py-2 text-[15px] font-semibold transition ${
    active ? 'bg-pharma-light text-pharma-dark' : 'text-ink hover:bg-mist'
  }`
}

export function Header() {
  const { lang, m, setLang } = useI18n()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-center gap-3 py-2.5">
          <div className="flex min-w-0 flex-1 items-center gap-3 overflow-x-auto py-1">
            <img src="/logos/university.jpg" alt={m.logos.university} className="h-12 w-auto max-w-none shrink-0 object-contain sm:h-14" />
            <img src="/logos/club.jpg" alt={m.logos.club} className="h-12 w-auto max-w-none shrink-0 object-contain sm:h-14" />
            <img src="/logos/ai.jpg" alt={m.logos.ai} className="h-16 w-auto max-w-none shrink-0 object-contain sm:h-20" />
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="hidden text-lg font-bold leading-none text-pharma-dark md:block">{m.brand}</span>
            <div className="flex rounded-full border border-line bg-mist p-1" role="group" aria-label={m.lang.label}>
              <button
                type="button"
                onClick={() => setLang('ar')}
                className={`min-h-10 rounded-full px-3 text-sm font-semibold ${lang === 'ar' ? 'bg-pharma text-white' : 'text-ink-soft'}`}
                aria-pressed={lang === 'ar'}
              >
                {m.lang.ar}
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`min-h-10 rounded-full px-3 text-sm font-semibold ${lang === 'en' ? 'bg-pharma text-white' : 'text-ink-soft'}`}
                aria-pressed={lang === 'en'}
              >
                {m.lang.en}
              </button>
            </div>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-2xl border border-line lg:hidden"
              aria-expanded={open}
              aria-label={open ? m.nav.close : m.nav.menu}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="flex w-5 flex-col gap-1.5">
                <span className="h-0.5 bg-ink" />
                <span className="h-0.5 bg-ink" />
                <span className="h-0.5 bg-ink" />
              </span>
            </button>
          </div>
        </div>
        <p className="pb-2 text-base font-bold text-pharma-dark md:hidden">{m.brand}</p>
        <nav className="hidden gap-1 pb-3 lg:flex" aria-label={m.nav.menu}>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} className={({ isActive }) => itemClass(isActive)} onClick={() => setOpen(false)}>
              {m.nav[link.key]}
            </NavLink>
          ))}
        </nav>
        {open && (
          <nav className="flex flex-col gap-1 pb-3 lg:hidden" aria-label={m.nav.menu}>
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === '/'} className={({ isActive }) => itemClass(isActive)} onClick={() => setOpen(false)}>
                {m.nav[link.key]}
              </NavLink>
            ))}
          </nav>
        )}
      </div>
      <div className="h-0.5 bg-gradient-to-l from-pharma-light via-pharma to-pharma-dark" />
    </header>
  )
}

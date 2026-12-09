import { useI18n } from '../i18n/LanguageProvider.tsx'

export function Footer() {
  const { m } = useI18n()
  return (
    <footer className="mt-16 border-t border-line bg-mist">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="text-lg font-bold text-pharma-dark">{m.brand}</p>
          <p className="mt-2 max-w-xl text-sm leading-7 text-ink-soft">{m.footer.note}</p>
          <p className="mt-3 max-w-xl text-sm leading-7 text-pharma-deep">{m.footer.safety}</p>
        </div>
        <div className="flex flex-wrap items-center justify-start gap-4 md:justify-end">
          <img src="/logos/university.jpg" alt={m.logos.university} className="h-12 w-auto max-w-[160px] object-contain" />
          <img src="/logos/club.jpg" alt={m.logos.club} className="h-12 w-auto max-w-[170px] object-contain" />
          <img src="/logos/ai.jpg" alt={m.logos.ai} className="h-16 w-auto max-w-[74px] object-contain" />
        </div>
      </div>
    </footer>
  )
}

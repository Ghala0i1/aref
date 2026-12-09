import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { messages, type Lang, type Messages } from './messages.ts'

interface LanguageValue {
  lang: Lang
  dir: 'rtl' | 'ltr'
  m: Messages
  setLang: (lang: Lang) => void
  toggleLang: () => void
}

const LanguageContext = createContext<LanguageValue | null>(null)

function readLang(): Lang {
  const saved = localStorage.getItem('aref-lang')
  return saved === 'en' ? 'en' : 'ar'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readLang)

  useEffect(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = lang
    document.documentElement.dir = dir
    document.title = messages[lang].metaTitle
    localStorage.setItem('aref-lang', lang)
  }, [lang])

  const value = useMemo<LanguageValue>(
    () => ({
      lang,
      dir: lang === 'ar' ? 'rtl' : 'ltr',
      m: messages[lang],
      setLang: setLangState,
      toggleLang: () => setLangState((current) => (current === 'ar' ? 'en' : 'ar')),
    }),
    [lang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useI18n() {
  const value = useContext(LanguageContext)
  if (!value) throw new Error('useI18n must be used within LanguageProvider')
  return value
}

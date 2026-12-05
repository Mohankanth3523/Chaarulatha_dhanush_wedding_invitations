import { createContext, useContext, useState, type ReactNode } from 'react'
import type { Bilingual, Lang } from '@/content/types'

interface LangValue {
  lang: Lang
  setLang: (l: Lang) => void
  t: (b: Bilingual) => string
}

const LangContext = createContext<LangValue | null>(null)

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('en')
  const t = (b: Bilingual) => b[lang]
  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLang(): LangValue {
  const v = useContext(LangContext)
  if (!v) throw new Error('useLang must be used inside <LangProvider>')
  return v
}

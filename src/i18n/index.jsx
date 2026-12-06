import { createContext, useContext, useEffect, useState } from 'react'
import { ru } from './ru'
import { ky } from './ky'

const dictionaries = { ru, ky }
const LangContext = createContext(null)

function readInitialLang() {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'ru' || saved === 'ky') return saved
  } catch {
    // localStorage может быть недоступен — остаёмся на русском
  }
  return 'ru'
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(readInitialLang)
  const t = dictionaries[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
    try {
      localStorage.setItem('lang', lang)
    } catch {
      // игнорируем
    }
  }, [lang, t])

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)

import { defineStore } from 'pinia'

const display = {
  english: 'English',
  chinese_traditional: '繁體中文',
  chinese_simplified: '简体中文',
  japanese: '日本語',
  korean: '한국어',
}

const isLanguage = (value) => Object.hasOwn(display, value ?? '')

//第一次來訪時，依瀏覽器語言決定
const detect = (header = '') => {
  const first = header.split(',')[0].toLowerCase()
  if (first.startsWith('ja')) return 'japanese'
  if (first.startsWith('ko')) return 'korean'
  if (!first.startsWith('zh')) return 'english'
  return /hans|cn|sg/.test(first) ? 'chinese_simplified' : 'chinese_traditional'
}

export const useLanguageControl = defineStore('useLanguageControl', () => {
  //存在 cookie，伺服器端就能直接輸出正確語言
  const cookie = useCookie('language', { maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' })
  const initial = isLanguage(cookie.value) ? cookie.value : detect(useRequestHeaders(['accept-language'])['accept-language'])

  const data = reactive({
    language: initial,
    display: display[initial],
  })

  const setLanguage = (language) => {
    if (!isLanguage(language)) return
    data.language = language
    data.display = display[language]
    cookie.value = language
  }

  //舊版把語言存在 localStorage，第一次載入時搬過來
  const migrateLocalLanguage = () => {
    const saved = localStorage.getItem('language')
    if (saved && !cookie.value) setLanguage(saved)
    localStorage.removeItem('language')
  }

  return { data, languages: display, setLanguage, migrateLocalLanguage }
})

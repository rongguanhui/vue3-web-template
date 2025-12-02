import { createI18n } from 'vue-i18n'
import en from '@/locales/lang/en.json'
import zhCN from '@/locales/lang/zh-CN.json'

const I18N_STORAGE_KEY = 'app_locale'

/**
 * @description Gets the default locale, preferring localStorage, then browser, then 'en'.
 */
const getDefaultLocale = (): string => {
  const storedLocale = localStorage.getItem(I18N_STORAGE_KEY)
  if (storedLocale) {
    return storedLocale
  }

  const browserLanguage = navigator.language.toLowerCase()
  if (browserLanguage.startsWith('zh')) {
    return 'zh-CN'
  }

  return 'en'
}

const i18n = createI18n({
  legacy: false,
  locale: getDefaultLocale(), // Set locale based on our logic
  fallbackLocale: 'en',
  messages: {
    en,
    'zh-CN': zhCN,
  },
})

/**
 * @description A helper function to set and persist the new language.
 * This will be used by our switcher component.
 * @param newLocale The new locale to set (e.g., 'en' or 'zh-CN').
 */
export function setLocale(newLocale: 'en' | 'zh-CN') {
  i18n.global.locale.value = newLocale
  localStorage.setItem(I18N_STORAGE_KEY, newLocale)
  // We can also update the document lang attribute for accessibility
  document.querySelector('html')?.setAttribute('lang', newLocale)
}

export default i18n

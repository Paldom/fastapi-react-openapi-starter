import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import HttpBackend from 'i18next-http-backend'
import { defaultLocale, locales } from './i18n/config'

void i18n
  .use(HttpBackend) // load /locales/{{lng}}/{{ns}}.json over HTTP
  .use(LanguageDetector) // detect user language
  .use(initReactI18next) // bind i18next to React
  .init({
    // what languages you actually ship:
    supportedLngs: locales,
    fallbackLng: defaultLocale,

    // where JSON files live
    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json',
    },

    // reduce 404s like /en-US/... if you only serve plain 'en' or 'hu'
    load: 'languageOnly',

    // default namespace
    ns: ['common'],
    defaultNS: 'common',

    // useful while wiring things up
    debug: import.meta.env.MODE === 'development',

    // not needed for React; it already escapes
    interpolation: { escapeValue: false },
  })

// Export for TypeScript
export const defaultNS = 'common'
export const resources = {
  en: {
    common: {
      app: { title: '' },
      nav: { health: '', users: '', todos: '' },
      health: {
        title: '',
        subtitle: '',
        live: '',
        ready: '',
        ok: '',
        notOk: '',
        error: '',
      },
      users: {
        title: '',
        subtitle: '',
        registerTitle: '',
        loginTitle: '',
        profileTitle: '',
        listTitle: '',
        email: '',
        password: '',
        create: '',
        creating: '',
        createSuccess: '',
        createError: '',
        signIn: '',
        signingIn: '',
        signOut: '',
        loginError: '',
        signInPrompt: '',
        profileError: '',
        listError: '',
        empty: '',
        validation: {
          register: '',
          login: '',
        },
        currentEmail: '',
      },
      todos: {
        title: '',
        subtitle: '',
        newTitle: '',
        descriptionLabel: '',
        descriptionPlaceholder: '',
        create: '',
        creating: '',
        createError: '',
        listError: '',
        emptyTitle: '',
        emptyDescription: '',
        markComplete: '',
        markIncomplete: '',
        edit: '',
        editLabel: '',
        save: '',
        delete: '',
        deleting: '',
        deleteTitle: '',
        deleteDescription: '',
        updateError: '',
        deleteError: '',
        validation: {
          required: '',
          max: '',
        },
      },
      common: {
        loading: '',
        error: '',
        retry: '',
        cancel: '',
      },
    },
  },
} as const

export { default } from 'i18next'

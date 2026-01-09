// @ts-nocheck
function stryNS_9fa48() {
  var g = typeof globalThis === 'object' && globalThis && globalThis.Math === Math && globalThis || new Function("return this")();
  var ns = g.__stryker__ || (g.__stryker__ = {});
  if (ns.activeMutant === undefined && g.process && g.process.env && g.process.env.__STRYKER_ACTIVE_MUTANT__) {
    ns.activeMutant = g.process.env.__STRYKER_ACTIVE_MUTANT__;
  }
  function retrieveNS() {
    return ns;
  }
  stryNS_9fa48 = retrieveNS;
  return retrieveNS();
}
stryNS_9fa48();
function stryCov_9fa48() {
  var ns = stryNS_9fa48();
  var cov = ns.mutantCoverage || (ns.mutantCoverage = {
    static: {},
    perTest: {}
  });
  function cover() {
    var c = cov.static;
    if (ns.currentTestId) {
      c = cov.perTest[ns.currentTestId] = cov.perTest[ns.currentTestId] || {};
    }
    var a = arguments;
    for (var i = 0; i < a.length; i++) {
      c[a[i]] = (c[a[i]] || 0) + 1;
    }
  }
  stryCov_9fa48 = cover;
  cover.apply(null, arguments);
}
function stryMutAct_9fa48(id) {
  var ns = stryNS_9fa48();
  function isActive(id) {
    if (ns.activeMutant === id) {
      if (ns.hitCount !== void 0 && ++ns.hitCount > ns.hitLimit) {
        throw new Error('Stryker: Hit count limit reached (' + ns.hitCount + ')');
      }
      return true;
    }
    return false;
  }
  stryMutAct_9fa48 = isActive;
  return isActive(id);
}
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import HttpBackend from 'i18next-http-backend';
import { defaultLocale, locales } from './i18n/config';
void i18n.use(HttpBackend) // load /locales/{{lng}}/{{ns}}.json over HTTP
.use(LanguageDetector) // detect user language
.use(initReactI18next) // bind i18next to React
.init(stryMutAct_9fa48("710") ? {} : (stryCov_9fa48("710"), {
  // what languages you actually ship:
  supportedLngs: locales,
  fallbackLng: defaultLocale,
  // where JSON files live
  backend: stryMutAct_9fa48("711") ? {} : (stryCov_9fa48("711"), {
    loadPath: stryMutAct_9fa48("712") ? "" : (stryCov_9fa48("712"), '/locales/{{lng}}/{{ns}}.json')
  }),
  // reduce 404s like /en-US/... if you only serve plain 'en' or 'hu'
  load: stryMutAct_9fa48("713") ? "" : (stryCov_9fa48("713"), 'languageOnly'),
  // default namespace
  ns: stryMutAct_9fa48("714") ? [] : (stryCov_9fa48("714"), [stryMutAct_9fa48("715") ? "" : (stryCov_9fa48("715"), 'common')]),
  defaultNS: stryMutAct_9fa48("716") ? "" : (stryCov_9fa48("716"), 'common'),
  // useful while wiring things up
  debug: stryMutAct_9fa48("719") ? import.meta.env.MODE !== 'development' : stryMutAct_9fa48("718") ? false : stryMutAct_9fa48("717") ? true : (stryCov_9fa48("717", "718", "719"), import.meta.env.MODE === (stryMutAct_9fa48("720") ? "" : (stryCov_9fa48("720"), 'development'))),
  // not needed for React; it already escapes
  interpolation: stryMutAct_9fa48("721") ? {} : (stryCov_9fa48("721"), {
    escapeValue: stryMutAct_9fa48("722") ? true : (stryCov_9fa48("722"), false)
  })
}));

// Export for TypeScript
export const defaultNS = stryMutAct_9fa48("723") ? "" : (stryCov_9fa48("723"), 'common');
export const resources = {
  en: {
    common: {
      app: {
        title: ''
      },
      nav: {
        health: '',
        users: '',
        todos: ''
      },
      health: {
        title: '',
        subtitle: '',
        live: '',
        ready: '',
        ok: '',
        notOk: '',
        error: ''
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
          login: ''
        },
        currentEmail: ''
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
          max: ''
        }
      },
      common: {
        loading: '',
        error: '',
        retry: '',
        cancel: ''
      }
    }
  }
} as const;
export { default } from 'i18next';
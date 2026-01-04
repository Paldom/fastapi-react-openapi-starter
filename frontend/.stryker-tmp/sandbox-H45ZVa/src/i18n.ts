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
.init(stryMutAct_9fa48("910") ? {} : (stryCov_9fa48("910"), {
  // what languages you actually ship:
  supportedLngs: locales,
  fallbackLng: defaultLocale,
  // where JSON files live
  backend: stryMutAct_9fa48("911") ? {} : (stryCov_9fa48("911"), {
    loadPath: stryMutAct_9fa48("912") ? "" : (stryCov_9fa48("912"), '/locales/{{lng}}/{{ns}}.json')
  }),
  // reduce 404s like /en-US/... if you only serve plain 'en' or 'hu'
  load: stryMutAct_9fa48("913") ? "" : (stryCov_9fa48("913"), 'languageOnly'),
  // default namespace
  ns: stryMutAct_9fa48("914") ? [] : (stryCov_9fa48("914"), [stryMutAct_9fa48("915") ? "" : (stryCov_9fa48("915"), 'common')]),
  defaultNS: stryMutAct_9fa48("916") ? "" : (stryCov_9fa48("916"), 'common'),
  // useful while wiring things up
  debug: stryMutAct_9fa48("919") ? import.meta.env.MODE !== 'development' : stryMutAct_9fa48("918") ? false : stryMutAct_9fa48("917") ? true : (stryCov_9fa48("917", "918", "919"), import.meta.env.MODE === (stryMutAct_9fa48("920") ? "" : (stryCov_9fa48("920"), 'development'))),
  // not needed for React; it already escapes
  interpolation: stryMutAct_9fa48("921") ? {} : (stryCov_9fa48("921"), {
    escapeValue: stryMutAct_9fa48("922") ? true : (stryCov_9fa48("922"), false)
  })
}));

// Export for TypeScript
export const defaultNS = stryMutAct_9fa48("923") ? "" : (stryCov_9fa48("923"), 'common');
export const resources = {
  en: {
    common: {
      app: {
        title: ''
      },
      nav: {
        health: '',
        users: ''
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
      common: {
        loading: '',
        error: '',
        retry: ''
      }
    }
  }
} as const;
export { default } from 'i18next';
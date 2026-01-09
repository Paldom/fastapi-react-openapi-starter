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
import '@testing-library/jest-dom/vitest';
import { afterAll, afterEach, beforeAll } from 'vitest';
import { server } from '@/mocks/server';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enCommon from '../../public/locales/en/common.json';

// Initialize i18next for tests
void i18n.use(initReactI18next).init(stryMutAct_9fa48("843") ? {} : (stryCov_9fa48("843"), {
  lng: stryMutAct_9fa48("844") ? "" : (stryCov_9fa48("844"), 'en'),
  fallbackLng: stryMutAct_9fa48("845") ? "" : (stryCov_9fa48("845"), 'en'),
  ns: stryMutAct_9fa48("846") ? [] : (stryCov_9fa48("846"), [stryMutAct_9fa48("847") ? "" : (stryCov_9fa48("847"), 'common')]),
  defaultNS: stryMutAct_9fa48("848") ? "" : (stryCov_9fa48("848"), 'common'),
  resources: stryMutAct_9fa48("849") ? {} : (stryCov_9fa48("849"), {
    en: stryMutAct_9fa48("850") ? {} : (stryCov_9fa48("850"), {
      common: enCommon
    })
  }),
  interpolation: stryMutAct_9fa48("851") ? {} : (stryCov_9fa48("851"), {
    escapeValue: stryMutAct_9fa48("852") ? true : (stryCov_9fa48("852"), false)
  })
}));
beforeAll(stryMutAct_9fa48("853") ? () => undefined : (stryCov_9fa48("853"), () => server.listen(stryMutAct_9fa48("854") ? {} : (stryCov_9fa48("854"), {
  onUnhandledRequest: stryMutAct_9fa48("855") ? "" : (stryCov_9fa48("855"), 'error')
}))));
afterEach(stryMutAct_9fa48("856") ? () => undefined : (stryCov_9fa48("856"), () => server.resetHandlers()));
afterAll(stryMutAct_9fa48("857") ? () => undefined : (stryCov_9fa48("857"), () => server.close()));
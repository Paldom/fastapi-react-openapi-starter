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
import { useTranslation } from 'react-i18next';
import { defaultLocale, locales, type Locale } from '@/i18n/config';
import { Button } from './Button';
export function LanguageSwitcher() {
  if (stryMutAct_9fa48("768")) {
    {}
  } else {
    stryCov_9fa48("768");
    const {
      i18n
    } = useTranslation();
    const labels: Record<Locale, string> = stryMutAct_9fa48("769") ? {} : (stryCov_9fa48("769"), {
      en: stryMutAct_9fa48("770") ? "" : (stryCov_9fa48("770"), 'English'),
      hu: stryMutAct_9fa48("771") ? "" : (stryCov_9fa48("771"), 'Magyar')
    });
    const languages = locales.map(stryMutAct_9fa48("772") ? () => undefined : (stryCov_9fa48("772"), code => stryMutAct_9fa48("773") ? {} : (stryCov_9fa48("773"), {
      code,
      label: stryMutAct_9fa48("774") ? labels[code] && code : (stryCov_9fa48("774"), labels[code] ?? code)
    })));
    return <div className="flex gap-2">
      {languages.map(stryMutAct_9fa48("775") ? () => undefined : (stryCov_9fa48("775"), ({
        code,
        label
      }) => <Button key={code} variant={(stryMutAct_9fa48("778") ? (i18n.resolvedLanguage ?? defaultLocale) !== code : stryMutAct_9fa48("777") ? false : stryMutAct_9fa48("776") ? true : (stryCov_9fa48("776", "777", "778"), (stryMutAct_9fa48("779") ? i18n.resolvedLanguage && defaultLocale : (stryCov_9fa48("779"), i18n.resolvedLanguage ?? defaultLocale)) === code)) ? stryMutAct_9fa48("780") ? "" : (stryCov_9fa48("780"), 'default') : stryMutAct_9fa48("781") ? "" : (stryCov_9fa48("781"), 'secondary')} size="sm" onClick={stryMutAct_9fa48("782") ? () => undefined : (stryCov_9fa48("782"), () => i18n.changeLanguage(code))}>
          {label}
        </Button>))}
    </div>;
  }
}
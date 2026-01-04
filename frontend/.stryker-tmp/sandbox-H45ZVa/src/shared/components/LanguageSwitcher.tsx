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
  if (stryMutAct_9fa48("968")) {
    {}
  } else {
    stryCov_9fa48("968");
    const {
      i18n
    } = useTranslation();
    const labels: Record<Locale, string> = stryMutAct_9fa48("969") ? {} : (stryCov_9fa48("969"), {
      en: stryMutAct_9fa48("970") ? "" : (stryCov_9fa48("970"), 'English'),
      hu: stryMutAct_9fa48("971") ? "" : (stryCov_9fa48("971"), 'Magyar')
    });
    const languages = locales.map(stryMutAct_9fa48("972") ? () => undefined : (stryCov_9fa48("972"), code => stryMutAct_9fa48("973") ? {} : (stryCov_9fa48("973"), {
      code,
      label: stryMutAct_9fa48("974") ? labels[code] && code : (stryCov_9fa48("974"), labels[code] ?? code)
    })));
    return <div className="flex gap-2">
      {languages.map(stryMutAct_9fa48("975") ? () => undefined : (stryCov_9fa48("975"), ({
        code,
        label
      }) => <Button key={code} variant={(stryMutAct_9fa48("978") ? (i18n.resolvedLanguage ?? defaultLocale) !== code : stryMutAct_9fa48("977") ? false : stryMutAct_9fa48("976") ? true : (stryCov_9fa48("976", "977", "978"), (stryMutAct_9fa48("979") ? i18n.resolvedLanguage && defaultLocale : (stryCov_9fa48("979"), i18n.resolvedLanguage ?? defaultLocale)) === code)) ? stryMutAct_9fa48("980") ? "" : (stryCov_9fa48("980"), 'default') : stryMutAct_9fa48("981") ? "" : (stryCov_9fa48("981"), 'secondary')} size="sm" onClick={stryMutAct_9fa48("982") ? () => undefined : (stryCov_9fa48("982"), () => i18n.changeLanguage(code))}>
          {label}
        </Button>))}
    </div>;
  }
}
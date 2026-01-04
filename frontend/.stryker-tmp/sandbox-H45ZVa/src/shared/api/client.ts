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
import axios, { type AxiosRequestConfig } from 'axios';
const instance = axios.create(stryMutAct_9fa48("925") ? {} : (stryCov_9fa48("925"), {
  baseURL: stryMutAct_9fa48("928") ? import.meta.env.VITE_API_BASE_URL && '/api' : stryMutAct_9fa48("927") ? false : stryMutAct_9fa48("926") ? true : (stryCov_9fa48("926", "927", "928"), import.meta.env.VITE_API_BASE_URL || (stryMutAct_9fa48("929") ? "" : (stryCov_9fa48("929"), '/api'))),
  timeout: 10000
}));
instance.interceptors.request.use(config => {
  if (stryMutAct_9fa48("930")) {
    {}
  } else {
    stryCov_9fa48("930");
    // Only access localStorage on the client side
    if (stryMutAct_9fa48("933") ? typeof window === 'undefined' : stryMutAct_9fa48("932") ? false : stryMutAct_9fa48("931") ? true : (stryCov_9fa48("931", "932", "933"), typeof window !== (stryMutAct_9fa48("934") ? "" : (stryCov_9fa48("934"), 'undefined')))) {
      if (stryMutAct_9fa48("935")) {
        {}
      } else {
        stryCov_9fa48("935");
        const token = localStorage.getItem(stryMutAct_9fa48("936") ? "" : (stryCov_9fa48("936"), 'authToken'));
        if (stryMutAct_9fa48("938") ? false : stryMutAct_9fa48("937") ? true : (stryCov_9fa48("937", "938"), token)) {
          if (stryMutAct_9fa48("939")) {
            {}
          } else {
            stryCov_9fa48("939");
            config.headers.Authorization = stryMutAct_9fa48("940") ? `` : (stryCov_9fa48("940"), `Bearer ${token}`);
          }
        }
      }
    }
    return config;
  }
});
export const customInstance = <T,>(config: AxiosRequestConfig): Promise<T> => {
  if (stryMutAct_9fa48("941")) {
    {}
  } else {
    stryCov_9fa48("941");
    return instance.request<T>(config).then(stryMutAct_9fa48("942") ? () => undefined : (stryCov_9fa48("942"), ({
      data
    }) => data));
  }
};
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
import { create } from 'zustand';
import { devtools, subscribeWithSelector } from 'zustand/middleware';
type Theme = 'light' | 'dark';
type UIState = {
  sidebarCollapsed: boolean;
  theme: Theme;
  toggleSidebar: () => void;
  setTheme: (theme: Theme) => void;
};
export const useUIStore = create<UIState>()(devtools(subscribeWithSelector(stryMutAct_9fa48("831") ? () => undefined : (stryCov_9fa48("831"), set => stryMutAct_9fa48("832") ? {} : (stryCov_9fa48("832"), {
  sidebarCollapsed: stryMutAct_9fa48("833") ? true : (stryCov_9fa48("833"), false),
  theme: stryMutAct_9fa48("834") ? "" : (stryCov_9fa48("834"), 'light'),
  toggleSidebar: stryMutAct_9fa48("835") ? () => undefined : (stryCov_9fa48("835"), () => set(stryMutAct_9fa48("836") ? () => undefined : (stryCov_9fa48("836"), state => stryMutAct_9fa48("837") ? {} : (stryCov_9fa48("837"), {
    sidebarCollapsed: stryMutAct_9fa48("838") ? state.sidebarCollapsed : (stryCov_9fa48("838"), !state.sidebarCollapsed)
  })))),
  setTheme: stryMutAct_9fa48("839") ? () => undefined : (stryCov_9fa48("839"), theme => set(stryMutAct_9fa48("840") ? {} : (stryCov_9fa48("840"), {
    theme
  })))
}))), stryMutAct_9fa48("841") ? {} : (stryCov_9fa48("841"), {
  name: stryMutAct_9fa48("842") ? "" : (stryCov_9fa48("842"), 'UIStore')
})));
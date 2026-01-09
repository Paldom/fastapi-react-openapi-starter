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
import { createBrowserRouter } from 'react-router-dom';
import { AppLayout } from '@/shared/layout/AppLayout';
import { AppRouteError } from '@/shared/layout/AppRouteError';
const hydrateFallback = <div className="flex min-h-screen items-center justify-center">
    <p>Loading application...</p>
  </div>;
export const router = createBrowserRouter(stryMutAct_9fa48("11") ? [] : (stryCov_9fa48("11"), [stryMutAct_9fa48("12") ? {} : (stryCov_9fa48("12"), {
  path: stryMutAct_9fa48("13") ? "" : (stryCov_9fa48("13"), '/'),
  element: <AppLayout />,
  errorElement: <AppRouteError />,
  hydrateFallbackElement: hydrateFallback,
  children: stryMutAct_9fa48("14") ? [] : (stryCov_9fa48("14"), [stryMutAct_9fa48("15") ? {} : (stryCov_9fa48("15"), {
    index: stryMutAct_9fa48("16") ? false : (stryCov_9fa48("16"), true),
    lazy: async () => {
      if (stryMutAct_9fa48("17")) {
        {}
      } else {
        stryCov_9fa48("17");
        const {
          HealthPage
        } = await import(stryMutAct_9fa48("18") ? "" : (stryCov_9fa48("18"), '@/features/health/pages/HealthPage'));
        return stryMutAct_9fa48("19") ? {} : (stryCov_9fa48("19"), {
          Component: HealthPage
        });
      }
    },
    errorElement: <AppRouteError />
  }), stryMutAct_9fa48("20") ? {} : (stryCov_9fa48("20"), {
    path: stryMutAct_9fa48("21") ? "" : (stryCov_9fa48("21"), 'users'),
    lazy: async () => {
      if (stryMutAct_9fa48("22")) {
        {}
      } else {
        stryCov_9fa48("22");
        const {
          UsersPage
        } = await import(stryMutAct_9fa48("23") ? "" : (stryCov_9fa48("23"), '@/features/users/pages/UsersPage'));
        return stryMutAct_9fa48("24") ? {} : (stryCov_9fa48("24"), {
          Component: UsersPage
        });
      }
    },
    errorElement: <AppRouteError />
  }), stryMutAct_9fa48("25") ? {} : (stryCov_9fa48("25"), {
    path: stryMutAct_9fa48("26") ? "" : (stryCov_9fa48("26"), 'todos'),
    lazy: async () => {
      if (stryMutAct_9fa48("27")) {
        {}
      } else {
        stryCov_9fa48("27");
        const {
          TodosPage
        } = await import(stryMutAct_9fa48("28") ? "" : (stryCov_9fa48("28"), '@/features/todos/pages/TodosPage'));
        return stryMutAct_9fa48("29") ? {} : (stryCov_9fa48("29"), {
          Component: TodosPage
        });
      }
    },
    errorElement: <AppRouteError />
  })])
})]));
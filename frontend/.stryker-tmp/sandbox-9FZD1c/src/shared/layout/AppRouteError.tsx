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
import { Button } from '@/shared/components/Button';
import { isRouteErrorResponse, useNavigate, useRouteError } from 'react-router-dom';
export function AppRouteError() {
  if (stryMutAct_9fa48("795")) {
    {}
  } else {
    stryCov_9fa48("795");
    const navigate = useNavigate();
    const error = useRouteError();
    let message = stryMutAct_9fa48("796") ? "" : (stryCov_9fa48("796"), 'An unexpected error occurred.');
    if (stryMutAct_9fa48("798") ? false : stryMutAct_9fa48("797") ? true : (stryCov_9fa48("797", "798"), isRouteErrorResponse(error))) {
      if (stryMutAct_9fa48("799")) {
        {}
      } else {
        stryCov_9fa48("799");
        message = stryMutAct_9fa48("802") ? error.statusText && `Request failed with status ${error.status}` : stryMutAct_9fa48("801") ? false : stryMutAct_9fa48("800") ? true : (stryCov_9fa48("800", "801", "802"), error.statusText || (stryMutAct_9fa48("803") ? `` : (stryCov_9fa48("803"), `Request failed with status ${error.status}`)));
      }
    } else if (stryMutAct_9fa48("805") ? false : stryMutAct_9fa48("804") ? true : (stryCov_9fa48("804", "805"), error instanceof Error)) {
      if (stryMutAct_9fa48("806")) {
        {}
      } else {
        stryCov_9fa48("806");
        message = error.message;
      }
    }
    return <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-muted/20 p-8 text-center">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold">Something went wrong</h1>
        <p className="max-w-md text-balance text-sm text-muted-foreground">
          {message}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button onClick={stryMutAct_9fa48("807") ? () => undefined : (stryCov_9fa48("807"), () => navigate(0))}>Try again</Button>
        <Button variant="outline" onClick={stryMutAct_9fa48("808") ? () => undefined : (stryCov_9fa48("808"), () => navigate(stryMutAct_9fa48("809") ? "" : (stryCov_9fa48("809"), '/'), stryMutAct_9fa48("810") ? {} : (stryCov_9fa48("810"), {
          replace: stryMutAct_9fa48("811") ? false : (stryCov_9fa48("811"), true)
        })))}>
          Go back home
        </Button>
      </div>
    </div>;
  }
}
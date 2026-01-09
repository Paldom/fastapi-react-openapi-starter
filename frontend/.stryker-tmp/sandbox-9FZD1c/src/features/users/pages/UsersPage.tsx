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
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { RegisterForm, LoginForm, UserProfile, UsersList } from '../components';
export function UsersPage() {
  if (stryMutAct_9fa48("687")) {
    {}
  } else {
    stryCov_9fa48("687");
    const {
      t
    } = useTranslation();
    const [token, setToken] = useState(() => {
      if (stryMutAct_9fa48("688")) {
        {}
      } else {
        stryCov_9fa48("688");
        if (stryMutAct_9fa48("691") ? typeof window !== 'undefined' : stryMutAct_9fa48("690") ? false : stryMutAct_9fa48("689") ? true : (stryCov_9fa48("689", "690", "691"), typeof window === (stryMutAct_9fa48("692") ? "" : (stryCov_9fa48("692"), 'undefined')))) {
          if (stryMutAct_9fa48("693")) {
            {}
          } else {
            stryCov_9fa48("693");
            return stryMutAct_9fa48("694") ? "Stryker was here!" : (stryCov_9fa48("694"), '');
          }
        }
        return stryMutAct_9fa48("695") ? localStorage.getItem('authToken') && '' : (stryCov_9fa48("695"), localStorage.getItem(stryMutAct_9fa48("696") ? "" : (stryCov_9fa48("696"), 'authToken')) ?? (stryMutAct_9fa48("697") ? "Stryker was here!" : (stryCov_9fa48("697"), '')));
      }
    });
    const handleLogin = (newToken: string) => {
      if (stryMutAct_9fa48("698")) {
        {}
      } else {
        stryCov_9fa48("698");
        setToken(newToken);
      }
    };
    const handleLogout = () => {
      if (stryMutAct_9fa48("699")) {
        {}
      } else {
        stryCov_9fa48("699");
        if (stryMutAct_9fa48("702") ? typeof window === 'undefined' : stryMutAct_9fa48("701") ? false : stryMutAct_9fa48("700") ? true : (stryCov_9fa48("700", "701", "702"), typeof window !== (stryMutAct_9fa48("703") ? "" : (stryCov_9fa48("703"), 'undefined')))) {
          if (stryMutAct_9fa48("704")) {
            {}
          } else {
            stryCov_9fa48("704");
            localStorage.removeItem(stryMutAct_9fa48("705") ? "" : (stryCov_9fa48("705"), 'authToken'));
          }
        }
        setToken(stryMutAct_9fa48("706") ? "Stryker was here!" : (stryCov_9fa48("706"), ''));
      }
    };
    const isAuthenticated = Boolean(token);
    return <section className="space-y-8 p-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">{t(stryMutAct_9fa48("707") ? "" : (stryCov_9fa48("707"), 'users.title'))}</h1>
        <p className="text-muted-foreground">{t(stryMutAct_9fa48("708") ? "" : (stryCov_9fa48("708"), 'users.subtitle'))}</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <RegisterForm />
        <LoginForm token={token} onLogin={handleLogin} onLogout={handleLogout} />
      </div>

      <UserProfile isAuthenticated={isAuthenticated} />
      <UsersList isAuthenticated={isAuthenticated} />
    </section>;
  }
}
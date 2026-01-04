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
  if (stryMutAct_9fa48("887")) {
    {}
  } else {
    stryCov_9fa48("887");
    const {
      t
    } = useTranslation();
    const [token, setToken] = useState(() => {
      if (stryMutAct_9fa48("888")) {
        {}
      } else {
        stryCov_9fa48("888");
        if (stryMutAct_9fa48("891") ? typeof window !== 'undefined' : stryMutAct_9fa48("890") ? false : stryMutAct_9fa48("889") ? true : (stryCov_9fa48("889", "890", "891"), typeof window === (stryMutAct_9fa48("892") ? "" : (stryCov_9fa48("892"), 'undefined')))) {
          if (stryMutAct_9fa48("893")) {
            {}
          } else {
            stryCov_9fa48("893");
            return stryMutAct_9fa48("894") ? "Stryker was here!" : (stryCov_9fa48("894"), '');
          }
        }
        return stryMutAct_9fa48("895") ? localStorage.getItem('authToken') && '' : (stryCov_9fa48("895"), localStorage.getItem(stryMutAct_9fa48("896") ? "" : (stryCov_9fa48("896"), 'authToken')) ?? (stryMutAct_9fa48("897") ? "Stryker was here!" : (stryCov_9fa48("897"), '')));
      }
    });
    const handleLogin = (newToken: string) => {
      if (stryMutAct_9fa48("898")) {
        {}
      } else {
        stryCov_9fa48("898");
        setToken(newToken);
      }
    };
    const handleLogout = () => {
      if (stryMutAct_9fa48("899")) {
        {}
      } else {
        stryCov_9fa48("899");
        if (stryMutAct_9fa48("902") ? typeof window === 'undefined' : stryMutAct_9fa48("901") ? false : stryMutAct_9fa48("900") ? true : (stryCov_9fa48("900", "901", "902"), typeof window !== (stryMutAct_9fa48("903") ? "" : (stryCov_9fa48("903"), 'undefined')))) {
          if (stryMutAct_9fa48("904")) {
            {}
          } else {
            stryCov_9fa48("904");
            localStorage.removeItem(stryMutAct_9fa48("905") ? "" : (stryCov_9fa48("905"), 'authToken'));
          }
        }
        setToken(stryMutAct_9fa48("906") ? "Stryker was here!" : (stryCov_9fa48("906"), ''));
      }
    };
    const isAuthenticated = Boolean(token);
    return <section className="space-y-8 p-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">{t(stryMutAct_9fa48("907") ? "" : (stryCov_9fa48("907"), 'users.title'))}</h1>
        <p className="text-muted-foreground">{t(stryMutAct_9fa48("908") ? "" : (stryCov_9fa48("908"), 'users.subtitle'))}</p>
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
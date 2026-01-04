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
import { memo } from 'react';
import { NavLink } from 'react-router-dom';
import { Activity, ListChecks, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';
import { useUIStore } from '@/shared/store/ui';
export const SideNav = memo(() => {
  if (stryMutAct_9fa48("1016")) {
    {}
  } else {
    stryCov_9fa48("1016");
    const {
      t
    } = useTranslation();
    const sidebarCollapsed = useUIStore(stryMutAct_9fa48("1017") ? () => undefined : (stryCov_9fa48("1017"), state => state.sidebarCollapsed));
    const navItems = [{
      to: '/',
      label: t('nav.health'),
      icon: Activity
    }, {
      to: '/users',
      label: t('nav.users'),
      icon: Users
    }, {
      to: '/todos',
      label: t('nav.todos'),
      icon: ListChecks
    }] as const;
    return <aside className={cn(stryMutAct_9fa48("1018") ? "" : (stryCov_9fa48("1018"), 'flex flex-col border-r bg-background transition-all duration-300'), sidebarCollapsed ? stryMutAct_9fa48("1019") ? "" : (stryCov_9fa48("1019"), 'w-16') : stryMutAct_9fa48("1020") ? "" : (stryCov_9fa48("1020"), 'w-64'))}>
      <nav className="flex-1 space-y-1 p-4" aria-label="Main navigation">
        {navItems.map(item => {
          if (stryMutAct_9fa48("1021")) {
            {}
          } else {
            stryCov_9fa48("1021");
            const Icon = item.icon;
            return <NavLink key={item.to} to={item.to} className={stryMutAct_9fa48("1022") ? () => undefined : (stryCov_9fa48("1022"), ({
              isActive
            }) => cn(stryMutAct_9fa48("1023") ? "" : (stryCov_9fa48("1023"), 'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors'), isActive ? stryMutAct_9fa48("1024") ? "" : (stryCov_9fa48("1024"), 'bg-primary text-primary-foreground') : stryMutAct_9fa48("1025") ? "" : (stryCov_9fa48("1025"), 'text-muted-foreground hover:bg-accent hover:text-accent-foreground')))} end>
              <Icon className="h-5 w-5 flex-shrink-0" aria-hidden />
              {stryMutAct_9fa48("1028") ? !sidebarCollapsed || <span>{item.label}</span> : stryMutAct_9fa48("1027") ? false : stryMutAct_9fa48("1026") ? true : (stryCov_9fa48("1026", "1027", "1028"), (stryMutAct_9fa48("1029") ? sidebarCollapsed : (stryCov_9fa48("1029"), !sidebarCollapsed)) && <span>{item.label}</span>)}
            </NavLink>;
          }
        })}
      </nav>
    </aside>;
  }
});
SideNav.displayName = stryMutAct_9fa48("1030") ? "" : (stryCov_9fa48("1030"), 'SideNav');
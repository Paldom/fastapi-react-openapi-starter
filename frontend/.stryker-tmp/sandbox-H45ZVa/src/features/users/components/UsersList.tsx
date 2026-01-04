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
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/Card';
import { useUsersListQuery } from '../hooks/use-users';
interface UsersListProps {
  isAuthenticated: boolean;
}
export function UsersList({
  isAuthenticated
}: UsersListProps) {
  if (stryMutAct_9fa48("845")) {
    {}
  } else {
    stryCov_9fa48("845");
    const {
      t
    } = useTranslation();
    const usersListQuery = useUsersListQuery(stryMutAct_9fa48("846") ? {} : (stryCov_9fa48("846"), {
      limit: 10,
      offset: 0
    }), isAuthenticated);
    const users = stryMutAct_9fa48("847") ? usersListQuery.data?.items && [] : (stryCov_9fa48("847"), (stryMutAct_9fa48("848") ? usersListQuery.data.items : (stryCov_9fa48("848"), usersListQuery.data?.items)) ?? (stryMutAct_9fa48("849") ? ["Stryker was here"] : (stryCov_9fa48("849"), [])));
    return <Card>
      <CardHeader>
        <CardTitle>{t(stryMutAct_9fa48("850") ? "" : (stryCov_9fa48("850"), 'users.listTitle'))}</CardTitle>
      </CardHeader>
      <CardContent>
        {(stryMutAct_9fa48("851") ? isAuthenticated : (stryCov_9fa48("851"), !isAuthenticated)) ? <p className="text-sm text-muted-foreground">{t(stryMutAct_9fa48("852") ? "" : (stryCov_9fa48("852"), 'users.signInPrompt'))}</p> : usersListQuery.isError ? <p className="text-sm text-destructive">{t(stryMutAct_9fa48("853") ? "" : (stryCov_9fa48("853"), 'users.listError'))}</p> : usersListQuery.isPending ? <p className="text-sm text-muted-foreground">{t(stryMutAct_9fa48("854") ? "" : (stryCov_9fa48("854"), 'common.loading'))}</p> : (stryMutAct_9fa48("858") ? users.length <= 0 : stryMutAct_9fa48("857") ? users.length >= 0 : stryMutAct_9fa48("856") ? false : stryMutAct_9fa48("855") ? true : (stryCov_9fa48("855", "856", "857", "858"), users.length > 0)) ? <ul className="space-y-2 text-sm">
            {users.map(stryMutAct_9fa48("859") ? () => undefined : (stryCov_9fa48("859"), user => <li key={user.id} className="rounded-md border p-3">
                <p className="font-medium">{user.email}</p>
                <p className="text-muted-foreground">{user.id}</p>
              </li>))}
          </ul> : <p className="text-sm text-muted-foreground">{t(stryMutAct_9fa48("860") ? "" : (stryCov_9fa48("860"), 'users.empty'))}</p>}
      </CardContent>
    </Card>;
  }
}
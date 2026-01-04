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
import { useAuthMeQuery } from '../hooks/use-users';
interface UserProfileProps {
  isAuthenticated: boolean;
}
export function UserProfile({
  isAuthenticated
}: UserProfileProps) {
  if (stryMutAct_9fa48("834")) {
    {}
  } else {
    stryCov_9fa48("834");
    const {
      t
    } = useTranslation();
    const authMeQuery = useAuthMeQuery(isAuthenticated);
    return <Card>
      <CardHeader>
        <CardTitle>{t(stryMutAct_9fa48("835") ? "" : (stryCov_9fa48("835"), 'users.profileTitle'))}</CardTitle>
      </CardHeader>
      <CardContent>
        {(stryMutAct_9fa48("836") ? isAuthenticated : (stryCov_9fa48("836"), !isAuthenticated)) ? <p className="text-sm text-muted-foreground">{t(stryMutAct_9fa48("837") ? "" : (stryCov_9fa48("837"), 'users.signInPrompt'))}</p> : authMeQuery.isError ? <p className="text-sm text-destructive">{t(stryMutAct_9fa48("838") ? "" : (stryCov_9fa48("838"), 'users.profileError'))}</p> : authMeQuery.isPending ? <p className="text-sm text-muted-foreground">{t(stryMutAct_9fa48("839") ? "" : (stryCov_9fa48("839"), 'common.loading'))}</p> : <div className="space-y-1 text-sm">
            <p>{t(stryMutAct_9fa48("840") ? "" : (stryCov_9fa48("840"), 'users.currentEmail'), stryMutAct_9fa48("841") ? {} : (stryCov_9fa48("841"), {
              email: stryMutAct_9fa48("842") ? authMeQuery.data?.email && '-' : (stryCov_9fa48("842"), (stryMutAct_9fa48("843") ? authMeQuery.data.email : (stryCov_9fa48("843"), authMeQuery.data?.email)) ?? (stryMutAct_9fa48("844") ? "" : (stryCov_9fa48("844"), '-')))
            }))}</p>
          </div>}
      </CardContent>
    </Card>;
  }
}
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
import { useQueryClient } from '@tanstack/react-query';
import { useAuthMe, useAuthToken } from '@/shared/api/generated/auth/auth';
import { useUsersCreate, useUsersList } from '@/shared/api/generated/users/users';
import type { BodyAuthToken, UserCreate, UsersListParams } from '@/shared/api/generated/models';
export function useUsersListQuery(params?: UsersListParams, enabled = stryMutAct_9fa48("661") ? false : (stryCov_9fa48("661"), true)) {
  if (stryMutAct_9fa48("662")) {
    {}
  } else {
    stryCov_9fa48("662");
    return useUsersList(params, stryMutAct_9fa48("663") ? {} : (stryCov_9fa48("663"), {
      query: stryMutAct_9fa48("664") ? {} : (stryCov_9fa48("664"), {
        enabled
      })
    }));
  }
}
export function useUsersCreateMutation() {
  if (stryMutAct_9fa48("665")) {
    {}
  } else {
    stryCov_9fa48("665");
    const queryClient = useQueryClient();
    const mutation = useUsersCreate(stryMutAct_9fa48("666") ? {} : (stryCov_9fa48("666"), {
      mutation: stryMutAct_9fa48("667") ? {} : (stryCov_9fa48("667"), {
        onSuccess: () => {
          if (stryMutAct_9fa48("668")) {
            {}
          } else {
            stryCov_9fa48("668");
            void queryClient.invalidateQueries(stryMutAct_9fa48("669") ? {} : (stryCov_9fa48("669"), {
              queryKey: stryMutAct_9fa48("670") ? [] : (stryCov_9fa48("670"), [stryMutAct_9fa48("671") ? "" : (stryCov_9fa48("671"), '/users')])
            }));
          }
        }
      })
    }));
    return stryMutAct_9fa48("672") ? {} : (stryCov_9fa48("672"), {
      ...mutation,
      mutate: stryMutAct_9fa48("673") ? () => undefined : (stryCov_9fa48("673"), (data: UserCreate) => mutation.mutate(stryMutAct_9fa48("674") ? {} : (stryCov_9fa48("674"), {
        data
      }))),
      mutateAsync: stryMutAct_9fa48("675") ? () => undefined : (stryCov_9fa48("675"), (data: UserCreate) => mutation.mutateAsync(stryMutAct_9fa48("676") ? {} : (stryCov_9fa48("676"), {
        data
      })))
    });
  }
}
export function useAuthTokenMutation() {
  if (stryMutAct_9fa48("677")) {
    {}
  } else {
    stryCov_9fa48("677");
    const mutation = useAuthToken();
    return stryMutAct_9fa48("678") ? {} : (stryCov_9fa48("678"), {
      ...mutation,
      mutate: stryMutAct_9fa48("679") ? () => undefined : (stryCov_9fa48("679"), (data: BodyAuthToken) => mutation.mutate(stryMutAct_9fa48("680") ? {} : (stryCov_9fa48("680"), {
        data
      }))),
      mutateAsync: stryMutAct_9fa48("681") ? () => undefined : (stryCov_9fa48("681"), (data: BodyAuthToken) => mutation.mutateAsync(stryMutAct_9fa48("682") ? {} : (stryCov_9fa48("682"), {
        data
      })))
    });
  }
}
export function useAuthMeQuery(enabled = stryMutAct_9fa48("683") ? false : (stryCov_9fa48("683"), true)) {
  if (stryMutAct_9fa48("684")) {
    {}
  } else {
    stryCov_9fa48("684");
    return useAuthMe(stryMutAct_9fa48("685") ? {} : (stryCov_9fa48("685"), {
      query: stryMutAct_9fa48("686") ? {} : (stryCov_9fa48("686"), {
        enabled
      })
    }));
  }
}
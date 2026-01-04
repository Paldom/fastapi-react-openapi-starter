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
export function useUsersListQuery(params?: UsersListParams, enabled = stryMutAct_9fa48("861") ? false : (stryCov_9fa48("861"), true)) {
  if (stryMutAct_9fa48("862")) {
    {}
  } else {
    stryCov_9fa48("862");
    return useUsersList(params, stryMutAct_9fa48("863") ? {} : (stryCov_9fa48("863"), {
      query: stryMutAct_9fa48("864") ? {} : (stryCov_9fa48("864"), {
        enabled
      })
    }));
  }
}
export function useUsersCreateMutation() {
  if (stryMutAct_9fa48("865")) {
    {}
  } else {
    stryCov_9fa48("865");
    const queryClient = useQueryClient();
    const mutation = useUsersCreate(stryMutAct_9fa48("866") ? {} : (stryCov_9fa48("866"), {
      mutation: stryMutAct_9fa48("867") ? {} : (stryCov_9fa48("867"), {
        onSuccess: () => {
          if (stryMutAct_9fa48("868")) {
            {}
          } else {
            stryCov_9fa48("868");
            void queryClient.invalidateQueries(stryMutAct_9fa48("869") ? {} : (stryCov_9fa48("869"), {
              queryKey: stryMutAct_9fa48("870") ? [] : (stryCov_9fa48("870"), [stryMutAct_9fa48("871") ? "" : (stryCov_9fa48("871"), '/users')])
            }));
          }
        }
      })
    }));
    return stryMutAct_9fa48("872") ? {} : (stryCov_9fa48("872"), {
      ...mutation,
      mutate: stryMutAct_9fa48("873") ? () => undefined : (stryCov_9fa48("873"), (data: UserCreate) => mutation.mutate(stryMutAct_9fa48("874") ? {} : (stryCov_9fa48("874"), {
        data
      }))),
      mutateAsync: stryMutAct_9fa48("875") ? () => undefined : (stryCov_9fa48("875"), (data: UserCreate) => mutation.mutateAsync(stryMutAct_9fa48("876") ? {} : (stryCov_9fa48("876"), {
        data
      })))
    });
  }
}
export function useAuthTokenMutation() {
  if (stryMutAct_9fa48("877")) {
    {}
  } else {
    stryCov_9fa48("877");
    const mutation = useAuthToken();
    return stryMutAct_9fa48("878") ? {} : (stryCov_9fa48("878"), {
      ...mutation,
      mutate: stryMutAct_9fa48("879") ? () => undefined : (stryCov_9fa48("879"), (data: BodyAuthToken) => mutation.mutate(stryMutAct_9fa48("880") ? {} : (stryCov_9fa48("880"), {
        data
      }))),
      mutateAsync: stryMutAct_9fa48("881") ? () => undefined : (stryCov_9fa48("881"), (data: BodyAuthToken) => mutation.mutateAsync(stryMutAct_9fa48("882") ? {} : (stryCov_9fa48("882"), {
        data
      })))
    });
  }
}
export function useAuthMeQuery(enabled = stryMutAct_9fa48("883") ? false : (stryCov_9fa48("883"), true)) {
  if (stryMutAct_9fa48("884")) {
    {}
  } else {
    stryCov_9fa48("884");
    return useAuthMe(stryMutAct_9fa48("885") ? {} : (stryCov_9fa48("885"), {
      query: stryMutAct_9fa48("886") ? {} : (stryCov_9fa48("886"), {
        enabled
      })
    }));
  }
}
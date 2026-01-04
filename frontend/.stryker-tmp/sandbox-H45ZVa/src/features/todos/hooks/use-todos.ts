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
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { Todo } from '../types';
import { todoRepository, type TodoCreateInput, type TodoDeleteInput, type TodoUpdateInput } from '../data/todoRepository';
const TODOS_QUERY_KEY = stryMutAct_9fa48("483") ? [] : (stryCov_9fa48("483"), [stryMutAct_9fa48("484") ? "" : (stryCov_9fa48("484"), 'todos')]);
export function useTodosQuery() {
  if (stryMutAct_9fa48("485")) {
    {}
  } else {
    stryCov_9fa48("485");
    return useQuery(stryMutAct_9fa48("486") ? {} : (stryCov_9fa48("486"), {
      queryKey: TODOS_QUERY_KEY,
      queryFn: async () => {
        if (stryMutAct_9fa48("487")) {
          {}
        } else {
          stryCov_9fa48("487");
          return todoRepository.list();
        }
      }
    }));
  }
}
export function useTodoCreateMutation() {
  if (stryMutAct_9fa48("488")) {
    {}
  } else {
    stryCov_9fa48("488");
    const queryClient = useQueryClient();
    return useMutation(stryMutAct_9fa48("489") ? {} : (stryCov_9fa48("489"), {
      mutationFn: async ({
        description
      }: TodoCreateInput) => {
        if (stryMutAct_9fa48("490")) {
          {}
        } else {
          stryCov_9fa48("490");
          return todoRepository.create(stryMutAct_9fa48("491") ? {} : (stryCov_9fa48("491"), {
            description
          }));
        }
      },
      onSuccess: todo => {
        if (stryMutAct_9fa48("492")) {
          {}
        } else {
          stryCov_9fa48("492");
          queryClient.setQueryData<Todo[]>(TODOS_QUERY_KEY, stryMutAct_9fa48("493") ? () => undefined : (stryCov_9fa48("493"), current => current ? stryMutAct_9fa48("494") ? [] : (stryCov_9fa48("494"), [...current, todo]) : stryMutAct_9fa48("495") ? [] : (stryCov_9fa48("495"), [todo])));
        }
      }
    }));
  }
}
export function useTodoUpdateMutation() {
  if (stryMutAct_9fa48("496")) {
    {}
  } else {
    stryCov_9fa48("496");
    const queryClient = useQueryClient();
    return useMutation(stryMutAct_9fa48("497") ? {} : (stryCov_9fa48("497"), {
      mutationFn: async ({
        id,
        description,
        completed
      }: TodoUpdateInput) => {
        if (stryMutAct_9fa48("498")) {
          {}
        } else {
          stryCov_9fa48("498");
          return todoRepository.update(stryMutAct_9fa48("499") ? {} : (stryCov_9fa48("499"), {
            id,
            description,
            completed
          }));
        }
      },
      onSuccess: todo => {
        if (stryMutAct_9fa48("500")) {
          {}
        } else {
          stryCov_9fa48("500");
          queryClient.setQueryData<Todo[]>(TODOS_QUERY_KEY, stryMutAct_9fa48("501") ? () => undefined : (stryCov_9fa48("501"), current => current ? current.map(stryMutAct_9fa48("502") ? () => undefined : (stryCov_9fa48("502"), item => (stryMutAct_9fa48("505") ? item.id !== todo.id : stryMutAct_9fa48("504") ? false : stryMutAct_9fa48("503") ? true : (stryCov_9fa48("503", "504", "505"), item.id === todo.id)) ? todo : item)) : current));
        }
      }
    }));
  }
}
export function useTodoDeleteMutation() {
  if (stryMutAct_9fa48("506")) {
    {}
  } else {
    stryCov_9fa48("506");
    const queryClient = useQueryClient();
    return useMutation(stryMutAct_9fa48("507") ? {} : (stryCov_9fa48("507"), {
      mutationFn: async ({
        id
      }: TodoDeleteInput) => {
        if (stryMutAct_9fa48("508")) {
          {}
        } else {
          stryCov_9fa48("508");
          await todoRepository.remove(stryMutAct_9fa48("509") ? {} : (stryCov_9fa48("509"), {
            id
          }));
        }
      },
      onSuccess: (_data, variables) => {
        if (stryMutAct_9fa48("510")) {
          {}
        } else {
          stryCov_9fa48("510");
          queryClient.setQueryData<Todo[]>(TODOS_QUERY_KEY, stryMutAct_9fa48("511") ? () => undefined : (stryCov_9fa48("511"), current => current ? stryMutAct_9fa48("512") ? current : (stryCov_9fa48("512"), current.filter(stryMutAct_9fa48("513") ? () => undefined : (stryCov_9fa48("513"), todo => stryMutAct_9fa48("516") ? todo.id === variables.id : stryMutAct_9fa48("515") ? false : stryMutAct_9fa48("514") ? true : (stryCov_9fa48("514", "515", "516"), todo.id !== variables.id)))) : current));
        }
      }
    }));
  }
}
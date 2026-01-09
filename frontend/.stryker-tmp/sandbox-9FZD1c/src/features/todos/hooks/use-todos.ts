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
import { useQueryClient, type QueryKey } from '@tanstack/react-query';
import { useTodosCreate, useTodosDelete, useTodosList, useTodosUpdate } from '@/shared/api/generated/todos/todos';
import type { ErrorResponse, HTTPValidationError, TodoCreate, TodoRead, TodoUpdate, TodosListParams, TodosPage } from '@/shared/api/generated/models';
const listQueryKey: QueryKey = stryMutAct_9fa48("461") ? [] : (stryCov_9fa48("461"), [stryMutAct_9fa48("462") ? "" : (stryCov_9fa48("462"), '/todos')]);
const isTestEnv = stryMutAct_9fa48("465") ? import.meta.env.MODE !== 'test' : stryMutAct_9fa48("464") ? false : stryMutAct_9fa48("463") ? true : (stryCov_9fa48("463", "464", "465"), import.meta.env.MODE === (stryMutAct_9fa48("466") ? "" : (stryCov_9fa48("466"), 'test')));
const retryDelay = stryMutAct_9fa48("467") ? () => undefined : (stryCov_9fa48("467"), (() => {
  const retryDelay = (attempt: number) => isTestEnv ? 0 : stryMutAct_9fa48("468") ? Math.max(1000 * 2 ** attempt, 4000) : (stryCov_9fa48("468"), Math.min(stryMutAct_9fa48("469") ? 1000 / 2 ** attempt : (stryCov_9fa48("469"), 1000 * 2 ** attempt), 4000));
  return retryDelay;
})());
type TodosMutationContext = {
  previousQueries: Array<[QueryKey, TodosPage | undefined]>;
};
const applyTodoUpdate = stryMutAct_9fa48("470") ? () => undefined : (stryCov_9fa48("470"), (() => {
  const applyTodoUpdate = (todo: TodoRead, data: TodoUpdate) => stryMutAct_9fa48("471") ? {} : (stryCov_9fa48("471"), {
    ...todo,
    ...((stryMutAct_9fa48("474") ? data.description === undefined : stryMutAct_9fa48("473") ? false : stryMutAct_9fa48("472") ? true : (stryCov_9fa48("472", "473", "474"), data.description !== undefined)) ? stryMutAct_9fa48("475") ? {} : (stryCov_9fa48("475"), {
      description: data.description
    }) : {}),
    ...((stryMutAct_9fa48("478") ? data.is_completed === undefined : stryMutAct_9fa48("477") ? false : stryMutAct_9fa48("476") ? true : (stryCov_9fa48("476", "477", "478"), data.is_completed !== undefined)) ? stryMutAct_9fa48("479") ? {} : (stryCov_9fa48("479"), {
      is_completed: data.is_completed
    }) : {})
  });
  return applyTodoUpdate;
})());
export function useTodosListQuery(params?: TodosListParams, enabled = stryMutAct_9fa48("480") ? false : (stryCov_9fa48("480"), true)) {
  if (stryMutAct_9fa48("481")) {
    {}
  } else {
    stryCov_9fa48("481");
    return useTodosList(params, stryMutAct_9fa48("482") ? {} : (stryCov_9fa48("482"), {
      query: stryMutAct_9fa48("483") ? {} : (stryCov_9fa48("483"), {
        enabled,
        retry: isTestEnv ? 0 : 2,
        retryDelay
      })
    }));
  }
}
export function useTodosCreateMutation() {
  if (stryMutAct_9fa48("484")) {
    {}
  } else {
    stryCov_9fa48("484");
    const queryClient = useQueryClient();
    const mutation = useTodosCreate(stryMutAct_9fa48("485") ? {} : (stryCov_9fa48("485"), {
      mutation: stryMutAct_9fa48("486") ? {} : (stryCov_9fa48("486"), {
        retry: 0,
        onSuccess: () => {
          if (stryMutAct_9fa48("487")) {
            {}
          } else {
            stryCov_9fa48("487");
            void queryClient.invalidateQueries(stryMutAct_9fa48("488") ? {} : (stryCov_9fa48("488"), {
              queryKey: listQueryKey
            }));
          }
        }
      })
    }));
    return stryMutAct_9fa48("489") ? {} : (stryCov_9fa48("489"), {
      ...mutation,
      mutate: stryMutAct_9fa48("490") ? () => undefined : (stryCov_9fa48("490"), (data: TodoCreate) => mutation.mutate(stryMutAct_9fa48("491") ? {} : (stryCov_9fa48("491"), {
        data
      }))),
      mutateAsync: stryMutAct_9fa48("492") ? () => undefined : (stryCov_9fa48("492"), (data: TodoCreate) => mutation.mutateAsync(stryMutAct_9fa48("493") ? {} : (stryCov_9fa48("493"), {
        data
      })))
    });
  }
}
export function useTodosUpdateMutation() {
  if (stryMutAct_9fa48("494")) {
    {}
  } else {
    stryCov_9fa48("494");
    const queryClient = useQueryClient();
    const mutation = useTodosUpdate<ErrorResponse | HTTPValidationError, TodosMutationContext>(stryMutAct_9fa48("495") ? {} : (stryCov_9fa48("495"), {
      mutation: stryMutAct_9fa48("496") ? {} : (stryCov_9fa48("496"), {
        retry: isTestEnv ? 0 : 1,
        retryDelay,
        onMutate: async ({
          todoId,
          data
        }) => {
          if (stryMutAct_9fa48("497")) {
            {}
          } else {
            stryCov_9fa48("497");
            await queryClient.cancelQueries(stryMutAct_9fa48("498") ? {} : (stryCov_9fa48("498"), {
              queryKey: listQueryKey
            }));
            const previousQueries = queryClient.getQueriesData<TodosPage>(stryMutAct_9fa48("499") ? {} : (stryCov_9fa48("499"), {
              queryKey: listQueryKey
            }));
            queryClient.setQueriesData<TodosPage>(stryMutAct_9fa48("500") ? {} : (stryCov_9fa48("500"), {
              queryKey: listQueryKey
            }), old => {
              if (stryMutAct_9fa48("501")) {
                {}
              } else {
                stryCov_9fa48("501");
                if (stryMutAct_9fa48("504") ? false : stryMutAct_9fa48("503") ? true : stryMutAct_9fa48("502") ? old : (stryCov_9fa48("502", "503", "504"), !old)) {
                  if (stryMutAct_9fa48("505")) {
                    {}
                  } else {
                    stryCov_9fa48("505");
                    return old;
                  }
                }
                return stryMutAct_9fa48("506") ? {} : (stryCov_9fa48("506"), {
                  ...old,
                  items: old.items.map(stryMutAct_9fa48("507") ? () => undefined : (stryCov_9fa48("507"), todo => (stryMutAct_9fa48("510") ? todo.id !== todoId : stryMutAct_9fa48("509") ? false : stryMutAct_9fa48("508") ? true : (stryCov_9fa48("508", "509", "510"), todo.id === todoId)) ? applyTodoUpdate(todo, data) : todo))
                });
              }
            });
            return stryMutAct_9fa48("511") ? {} : (stryCov_9fa48("511"), {
              previousQueries
            });
          }
        },
        onError: (_error, _variables, context) => {
          if (stryMutAct_9fa48("512")) {
            {}
          } else {
            stryCov_9fa48("512");
            stryMutAct_9fa48("514") ? context.previousQueries?.forEach(([queryKey, data]) => {
              queryClient.setQueryData(queryKey, data);
            }) : stryMutAct_9fa48("513") ? context?.previousQueries.forEach(([queryKey, data]) => {
              queryClient.setQueryData(queryKey, data);
            }) : (stryCov_9fa48("513", "514"), context?.previousQueries?.forEach(([queryKey, data]) => {
              if (stryMutAct_9fa48("515")) {
                {}
              } else {
                stryCov_9fa48("515");
                queryClient.setQueryData(queryKey, data);
              }
            }));
          }
        },
        onSettled: () => {
          if (stryMutAct_9fa48("516")) {
            {}
          } else {
            stryCov_9fa48("516");
            void queryClient.invalidateQueries(stryMutAct_9fa48("517") ? {} : (stryCov_9fa48("517"), {
              queryKey: listQueryKey
            }));
          }
        }
      })
    }));
    return stryMutAct_9fa48("518") ? {} : (stryCov_9fa48("518"), {
      ...mutation,
      mutate: stryMutAct_9fa48("519") ? () => undefined : (stryCov_9fa48("519"), (todoId: string, data: TodoUpdate) => mutation.mutate(stryMutAct_9fa48("520") ? {} : (stryCov_9fa48("520"), {
        todoId,
        data
      }))),
      mutateAsync: stryMutAct_9fa48("521") ? () => undefined : (stryCov_9fa48("521"), (todoId: string, data: TodoUpdate) => mutation.mutateAsync(stryMutAct_9fa48("522") ? {} : (stryCov_9fa48("522"), {
        todoId,
        data
      })))
    });
  }
}
export function useTodosDeleteMutation() {
  if (stryMutAct_9fa48("523")) {
    {}
  } else {
    stryCov_9fa48("523");
    const queryClient = useQueryClient();
    const mutation = useTodosDelete<ErrorResponse | HTTPValidationError, TodosMutationContext>(stryMutAct_9fa48("524") ? {} : (stryCov_9fa48("524"), {
      mutation: stryMutAct_9fa48("525") ? {} : (stryCov_9fa48("525"), {
        retry: isTestEnv ? 0 : 1,
        retryDelay,
        onMutate: async ({
          todoId
        }) => {
          if (stryMutAct_9fa48("526")) {
            {}
          } else {
            stryCov_9fa48("526");
            await queryClient.cancelQueries(stryMutAct_9fa48("527") ? {} : (stryCov_9fa48("527"), {
              queryKey: listQueryKey
            }));
            const previousQueries = queryClient.getQueriesData<TodosPage>(stryMutAct_9fa48("528") ? {} : (stryCov_9fa48("528"), {
              queryKey: listQueryKey
            }));
            queryClient.setQueriesData<TodosPage>(stryMutAct_9fa48("529") ? {} : (stryCov_9fa48("529"), {
              queryKey: listQueryKey
            }), old => {
              if (stryMutAct_9fa48("530")) {
                {}
              } else {
                stryCov_9fa48("530");
                if (stryMutAct_9fa48("533") ? false : stryMutAct_9fa48("532") ? true : stryMutAct_9fa48("531") ? old : (stryCov_9fa48("531", "532", "533"), !old)) {
                  if (stryMutAct_9fa48("534")) {
                    {}
                  } else {
                    stryCov_9fa48("534");
                    return old;
                  }
                }
                return stryMutAct_9fa48("535") ? {} : (stryCov_9fa48("535"), {
                  ...old,
                  items: stryMutAct_9fa48("536") ? old.items : (stryCov_9fa48("536"), old.items.filter(stryMutAct_9fa48("537") ? () => undefined : (stryCov_9fa48("537"), todo => stryMutAct_9fa48("540") ? todo.id === todoId : stryMutAct_9fa48("539") ? false : stryMutAct_9fa48("538") ? true : (stryCov_9fa48("538", "539", "540"), todo.id !== todoId)))),
                  total: stryMutAct_9fa48("541") ? Math.min(0, old.total - 1) : (stryCov_9fa48("541"), Math.max(0, stryMutAct_9fa48("542") ? old.total + 1 : (stryCov_9fa48("542"), old.total - 1)))
                });
              }
            });
            return stryMutAct_9fa48("543") ? {} : (stryCov_9fa48("543"), {
              previousQueries
            });
          }
        },
        onError: (_error, _variables, context) => {
          if (stryMutAct_9fa48("544")) {
            {}
          } else {
            stryCov_9fa48("544");
            stryMutAct_9fa48("546") ? context.previousQueries?.forEach(([queryKey, data]) => {
              queryClient.setQueryData(queryKey, data);
            }) : stryMutAct_9fa48("545") ? context?.previousQueries.forEach(([queryKey, data]) => {
              queryClient.setQueryData(queryKey, data);
            }) : (stryCov_9fa48("545", "546"), context?.previousQueries?.forEach(([queryKey, data]) => {
              if (stryMutAct_9fa48("547")) {
                {}
              } else {
                stryCov_9fa48("547");
                queryClient.setQueryData(queryKey, data);
              }
            }));
          }
        },
        onSettled: () => {
          if (stryMutAct_9fa48("548")) {
            {}
          } else {
            stryCov_9fa48("548");
            void queryClient.invalidateQueries(stryMutAct_9fa48("549") ? {} : (stryCov_9fa48("549"), {
              queryKey: listQueryKey
            }));
          }
        }
      })
    }));
    return stryMutAct_9fa48("550") ? {} : (stryCov_9fa48("550"), {
      ...mutation,
      mutate: stryMutAct_9fa48("551") ? () => undefined : (stryCov_9fa48("551"), (todoId: string) => mutation.mutate(stryMutAct_9fa48("552") ? {} : (stryCov_9fa48("552"), {
        todoId
      }))),
      mutateAsync: stryMutAct_9fa48("553") ? () => undefined : (stryCov_9fa48("553"), (todoId: string) => mutation.mutateAsync(stryMutAct_9fa48("554") ? {} : (stryCov_9fa48("554"), {
        todoId
      })))
    });
  }
}
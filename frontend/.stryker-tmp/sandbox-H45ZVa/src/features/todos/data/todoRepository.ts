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
import { TODOS_STORAGE_KEY } from '../constants';
import type { Todo } from '../types';
export type TodoCreateInput = {
  description: string;
};
export type TodoUpdateInput = {
  id: string;
  description?: string;
  completed?: boolean;
};
export type TodoDeleteInput = {
  id: string;
};
export type TodoRepository = {
  list: () => Promise<Todo[]>;
  create: (input: TodoCreateInput) => Promise<Todo>;
  update: (input: TodoUpdateInput) => Promise<Todo>;
  remove: (input: TodoDeleteInput) => Promise<void>;
};
const delayMs = (stryMutAct_9fa48("349") ? import.meta.env.MODE !== 'test' : stryMutAct_9fa48("348") ? false : stryMutAct_9fa48("347") ? true : (stryCov_9fa48("347", "348", "349"), import.meta.env.MODE === (stryMutAct_9fa48("350") ? "" : (stryCov_9fa48("350"), 'test')))) ? 0 : 200;
const delay = stryMutAct_9fa48("351") ? () => undefined : (stryCov_9fa48("351"), (() => {
  const delay = () => new Promise<void>(resolve => {
    if (stryMutAct_9fa48("352")) {
      {}
    } else {
      stryCov_9fa48("352");
      setTimeout(stryMutAct_9fa48("353") ? () => undefined : (stryCov_9fa48("353"), () => resolve()), delayMs);
    }
  });
  return delay;
})());
const resolveTodoDataSource = (): 'local' | 'api' => {
  if (stryMutAct_9fa48("354")) {
    {}
  } else {
    stryCov_9fa48("354");
    const source = import.meta.env.VITE_TODO_DATA_SOURCE;
    if (stryMutAct_9fa48("357") ? source !== 'local' : stryMutAct_9fa48("356") ? false : stryMutAct_9fa48("355") ? true : (stryCov_9fa48("355", "356", "357"), source === (stryMutAct_9fa48("358") ? "" : (stryCov_9fa48("358"), 'local')))) {
      if (stryMutAct_9fa48("359")) {
        {}
      } else {
        stryCov_9fa48("359");
        return stryMutAct_9fa48("360") ? "" : (stryCov_9fa48("360"), 'local');
      }
    }
    return stryMutAct_9fa48("361") ? "" : (stryCov_9fa48("361"), 'api');
  }
};
const getStorage = () => {
  if (stryMutAct_9fa48("362")) {
    {}
  } else {
    stryCov_9fa48("362");
    if (stryMutAct_9fa48("365") ? typeof window !== 'undefined' : stryMutAct_9fa48("364") ? false : stryMutAct_9fa48("363") ? true : (stryCov_9fa48("363", "364", "365"), typeof window === (stryMutAct_9fa48("366") ? "" : (stryCov_9fa48("366"), 'undefined')))) {
      if (stryMutAct_9fa48("367")) {
        {}
      } else {
        stryCov_9fa48("367");
        return null;
      }
    }
    try {
      if (stryMutAct_9fa48("368")) {
        {}
      } else {
        stryCov_9fa48("368");
        return window.localStorage;
      }
    } catch {
      if (stryMutAct_9fa48("369")) {
        {}
      } else {
        stryCov_9fa48("369");
        return null;
      }
    }
  }
};
const isTodo = (value: unknown): value is Todo => {
  if (stryMutAct_9fa48("370")) {
    {}
  } else {
    stryCov_9fa48("370");
    if (stryMutAct_9fa48("373") ? !value && typeof value !== 'object' : stryMutAct_9fa48("372") ? false : stryMutAct_9fa48("371") ? true : (stryCov_9fa48("371", "372", "373"), (stryMutAct_9fa48("374") ? value : (stryCov_9fa48("374"), !value)) || (stryMutAct_9fa48("376") ? typeof value === 'object' : stryMutAct_9fa48("375") ? false : (stryCov_9fa48("375", "376"), typeof value !== (stryMutAct_9fa48("377") ? "" : (stryCov_9fa48("377"), 'object')))))) {
      if (stryMutAct_9fa48("378")) {
        {}
      } else {
        stryCov_9fa48("378");
        return stryMutAct_9fa48("379") ? true : (stryCov_9fa48("379"), false);
      }
    }
    const record = value as Todo;
    return stryMutAct_9fa48("382") ? typeof record.id === 'string' && typeof record.description === 'string' && typeof record.completed === 'boolean' || typeof record.createdAt === 'string' : stryMutAct_9fa48("381") ? false : stryMutAct_9fa48("380") ? true : (stryCov_9fa48("380", "381", "382"), (stryMutAct_9fa48("384") ? typeof record.id === 'string' && typeof record.description === 'string' || typeof record.completed === 'boolean' : stryMutAct_9fa48("383") ? true : (stryCov_9fa48("383", "384"), (stryMutAct_9fa48("386") ? typeof record.id === 'string' || typeof record.description === 'string' : stryMutAct_9fa48("385") ? true : (stryCov_9fa48("385", "386"), (stryMutAct_9fa48("388") ? typeof record.id !== 'string' : stryMutAct_9fa48("387") ? true : (stryCov_9fa48("387", "388"), typeof record.id === (stryMutAct_9fa48("389") ? "" : (stryCov_9fa48("389"), 'string')))) && (stryMutAct_9fa48("391") ? typeof record.description !== 'string' : stryMutAct_9fa48("390") ? true : (stryCov_9fa48("390", "391"), typeof record.description === (stryMutAct_9fa48("392") ? "" : (stryCov_9fa48("392"), 'string')))))) && (stryMutAct_9fa48("394") ? typeof record.completed !== 'boolean' : stryMutAct_9fa48("393") ? true : (stryCov_9fa48("393", "394"), typeof record.completed === (stryMutAct_9fa48("395") ? "" : (stryCov_9fa48("395"), 'boolean')))))) && (stryMutAct_9fa48("397") ? typeof record.createdAt !== 'string' : stryMutAct_9fa48("396") ? true : (stryCov_9fa48("396", "397"), typeof record.createdAt === (stryMutAct_9fa48("398") ? "" : (stryCov_9fa48("398"), 'string')))));
  }
};
const readTodos = (): Todo[] => {
  if (stryMutAct_9fa48("399")) {
    {}
  } else {
    stryCov_9fa48("399");
    const storage = getStorage();
    if (stryMutAct_9fa48("402") ? false : stryMutAct_9fa48("401") ? true : stryMutAct_9fa48("400") ? storage : (stryCov_9fa48("400", "401", "402"), !storage)) {
      if (stryMutAct_9fa48("403")) {
        {}
      } else {
        stryCov_9fa48("403");
        return stryMutAct_9fa48("404") ? ["Stryker was here"] : (stryCov_9fa48("404"), []);
      }
    }
    const raw = storage.getItem(TODOS_STORAGE_KEY);
    if (stryMutAct_9fa48("407") ? false : stryMutAct_9fa48("406") ? true : stryMutAct_9fa48("405") ? raw : (stryCov_9fa48("405", "406", "407"), !raw)) {
      if (stryMutAct_9fa48("408")) {
        {}
      } else {
        stryCov_9fa48("408");
        return stryMutAct_9fa48("409") ? ["Stryker was here"] : (stryCov_9fa48("409"), []);
      }
    }
    try {
      if (stryMutAct_9fa48("410")) {
        {}
      } else {
        stryCov_9fa48("410");
        const parsed: unknown = JSON.parse(raw);
        if (stryMutAct_9fa48("413") ? false : stryMutAct_9fa48("412") ? true : stryMutAct_9fa48("411") ? Array.isArray(parsed) : (stryCov_9fa48("411", "412", "413"), !Array.isArray(parsed))) {
          if (stryMutAct_9fa48("414")) {
            {}
          } else {
            stryCov_9fa48("414");
            throw new Error(stryMutAct_9fa48("415") ? "" : (stryCov_9fa48("415"), 'Invalid todos payload'));
          }
        }
        return stryMutAct_9fa48("416") ? parsed : (stryCov_9fa48("416"), parsed.filter(isTodo));
      }
    } catch {
      if (stryMutAct_9fa48("417")) {
        {}
      } else {
        stryCov_9fa48("417");
        throw new Error(stryMutAct_9fa48("418") ? "" : (stryCov_9fa48("418"), 'Unable to load todos'));
      }
    }
  }
};
const writeTodos = (todos: Todo[]) => {
  if (stryMutAct_9fa48("419")) {
    {}
  } else {
    stryCov_9fa48("419");
    const storage = getStorage();
    if (stryMutAct_9fa48("422") ? false : stryMutAct_9fa48("421") ? true : stryMutAct_9fa48("420") ? storage : (stryCov_9fa48("420", "421", "422"), !storage)) {
      if (stryMutAct_9fa48("423")) {
        {}
      } else {
        stryCov_9fa48("423");
        return;
      }
    }
    storage.setItem(TODOS_STORAGE_KEY, JSON.stringify(todos));
  }
};
const updateStoredTodos = (updater: (todos: Todo[]) => Todo[]) => {
  if (stryMutAct_9fa48("424")) {
    {}
  } else {
    stryCov_9fa48("424");
    const next = updater(readTodos());
    writeTodos(next);
    return next;
  }
};
let todoCounter = 0;
const createTodoId = () => {
  if (stryMutAct_9fa48("425")) {
    {}
  } else {
    stryCov_9fa48("425");
    if (stryMutAct_9fa48("428") ? typeof crypto !== 'undefined' || 'randomUUID' in crypto : stryMutAct_9fa48("427") ? false : stryMutAct_9fa48("426") ? true : (stryCov_9fa48("426", "427", "428"), (stryMutAct_9fa48("430") ? typeof crypto === 'undefined' : stryMutAct_9fa48("429") ? true : (stryCov_9fa48("429", "430"), typeof crypto !== (stryMutAct_9fa48("431") ? "" : (stryCov_9fa48("431"), 'undefined')))) && (stryMutAct_9fa48("432") ? "" : (stryCov_9fa48("432"), 'randomUUID')) in crypto)) {
      if (stryMutAct_9fa48("433")) {
        {}
      } else {
        stryCov_9fa48("433");
        return crypto.randomUUID();
      }
    }
    stryMutAct_9fa48("434") ? todoCounter -= 1 : (stryCov_9fa48("434"), todoCounter += 1);
    return stryMutAct_9fa48("435") ? `` : (stryCov_9fa48("435"), `todo-${Date.now()}-${todoCounter}`);
  }
};
const createTodo = stryMutAct_9fa48("436") ? () => undefined : (stryCov_9fa48("436"), (() => {
  const createTodo = (description: string): Todo => stryMutAct_9fa48("437") ? {} : (stryCov_9fa48("437"), {
    id: createTodoId(),
    description,
    completed: stryMutAct_9fa48("438") ? true : (stryCov_9fa48("438"), false),
    createdAt: new Date().toISOString()
  });
  return createTodo;
})());
const createLocalRepository = stryMutAct_9fa48("439") ? () => undefined : (stryCov_9fa48("439"), (() => {
  const createLocalRepository = (): TodoRepository => stryMutAct_9fa48("440") ? {} : (stryCov_9fa48("440"), {
    list: async () => {
      if (stryMutAct_9fa48("441")) {
        {}
      } else {
        stryCov_9fa48("441");
        await delay();
        return readTodos();
      }
    },
    create: async ({
      description
    }) => {
      if (stryMutAct_9fa48("442")) {
        {}
      } else {
        stryCov_9fa48("442");
        await delay();
        const newTodo = createTodo(description);
        updateStoredTodos(stryMutAct_9fa48("443") ? () => undefined : (stryCov_9fa48("443"), current => stryMutAct_9fa48("444") ? [] : (stryCov_9fa48("444"), [...current, newTodo])));
        return newTodo;
      }
    },
    update: async ({
      id,
      description,
      completed
    }) => {
      if (stryMutAct_9fa48("445")) {
        {}
      } else {
        stryCov_9fa48("445");
        await delay();
        const todos = updateStoredTodos(stryMutAct_9fa48("446") ? () => undefined : (stryCov_9fa48("446"), current => current.map(stryMutAct_9fa48("447") ? () => undefined : (stryCov_9fa48("447"), todo => (stryMutAct_9fa48("450") ? todo.id !== id : stryMutAct_9fa48("449") ? false : stryMutAct_9fa48("448") ? true : (stryCov_9fa48("448", "449", "450"), todo.id === id)) ? stryMutAct_9fa48("451") ? {} : (stryCov_9fa48("451"), {
          ...todo,
          description: stryMutAct_9fa48("452") ? description && todo.description : (stryCov_9fa48("452"), description ?? todo.description),
          completed: stryMutAct_9fa48("453") ? completed && todo.completed : (stryCov_9fa48("453"), completed ?? todo.completed)
        }) : todo))));
        const updatedTodo = todos.find(stryMutAct_9fa48("454") ? () => undefined : (stryCov_9fa48("454"), todo => stryMutAct_9fa48("457") ? todo.id !== id : stryMutAct_9fa48("456") ? false : stryMutAct_9fa48("455") ? true : (stryCov_9fa48("455", "456", "457"), todo.id === id)));
        if (stryMutAct_9fa48("460") ? false : stryMutAct_9fa48("459") ? true : stryMutAct_9fa48("458") ? updatedTodo : (stryCov_9fa48("458", "459", "460"), !updatedTodo)) {
          if (stryMutAct_9fa48("461")) {
            {}
          } else {
            stryCov_9fa48("461");
            throw new Error(stryMutAct_9fa48("462") ? "" : (stryCov_9fa48("462"), 'Todo not found'));
          }
        }
        return updatedTodo;
      }
    },
    remove: async ({
      id
    }) => {
      if (stryMutAct_9fa48("463")) {
        {}
      } else {
        stryCov_9fa48("463");
        await delay();
        updateStoredTodos(stryMutAct_9fa48("464") ? () => undefined : (stryCov_9fa48("464"), current => stryMutAct_9fa48("465") ? current : (stryCov_9fa48("465"), current.filter(stryMutAct_9fa48("466") ? () => undefined : (stryCov_9fa48("466"), todo => stryMutAct_9fa48("469") ? todo.id === id : stryMutAct_9fa48("468") ? false : stryMutAct_9fa48("467") ? true : (stryCov_9fa48("467", "468", "469"), todo.id !== id))))));
      }
    }
  });
  return createLocalRepository;
})());
const createApiRepository = (): TodoRepository => {
  if (stryMutAct_9fa48("470")) {
    {}
  } else {
    stryCov_9fa48("470");
    const buildNotReadyError = stryMutAct_9fa48("471") ? () => undefined : (stryCov_9fa48("471"), (() => {
      const buildNotReadyError = () => new Error(stryMutAct_9fa48("472") ? "" : (stryCov_9fa48("472"), 'Todo API contract not available yet. Set VITE_TODO_DATA_SOURCE=local until /todos endpoints are defined in openapi/openapi.json.'));
      return buildNotReadyError;
    })());
    const rejectNotReady = stryMutAct_9fa48("473") ? () => undefined : (stryCov_9fa48("473"), (() => {
      const rejectNotReady = <T,>(): Promise<T> => Promise.reject(buildNotReadyError());
      return rejectNotReady;
    })());
    return stryMutAct_9fa48("474") ? {} : (stryCov_9fa48("474"), {
      list: stryMutAct_9fa48("475") ? () => undefined : (stryCov_9fa48("475"), () => rejectNotReady()),
      create: stryMutAct_9fa48("476") ? () => undefined : (stryCov_9fa48("476"), () => rejectNotReady()),
      update: stryMutAct_9fa48("477") ? () => undefined : (stryCov_9fa48("477"), () => rejectNotReady()),
      remove: stryMutAct_9fa48("478") ? () => undefined : (stryCov_9fa48("478"), () => rejectNotReady())
    });
  }
};

// Local storage is a temporary fallback until the Todo API contract exists.
// Set VITE_TODO_DATA_SOURCE=local to enable it.
export const todoRepository: TodoRepository = (stryMutAct_9fa48("481") ? resolveTodoDataSource() !== 'api' : stryMutAct_9fa48("480") ? false : stryMutAct_9fa48("479") ? true : (stryCov_9fa48("479", "480", "481"), resolveTodoDataSource() === (stryMutAct_9fa48("482") ? "" : (stryCov_9fa48("482"), 'api')))) ? createApiRepository() : createLocalRepository();
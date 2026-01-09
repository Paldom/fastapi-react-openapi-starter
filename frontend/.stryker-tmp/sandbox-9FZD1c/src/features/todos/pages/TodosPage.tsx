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
import { TodoForm } from '../components/TodoForm';
import { TodoList } from '../components/TodoList';
import { useTodosListQuery } from '../hooks/use-todos';
export function TodosPage() {
  if (stryMutAct_9fa48("555")) {
    {}
  } else {
    stryCov_9fa48("555");
    const {
      t
    } = useTranslation();
    const todosQuery = useTodosListQuery(stryMutAct_9fa48("556") ? {} : (stryCov_9fa48("556"), {
      limit: 100,
      offset: 0
    }));
    const todos = stryMutAct_9fa48("557") ? todosQuery.data?.items && [] : (stryCov_9fa48("557"), (stryMutAct_9fa48("558") ? todosQuery.data.items : (stryCov_9fa48("558"), todosQuery.data?.items)) ?? (stryMutAct_9fa48("559") ? ["Stryker was here"] : (stryCov_9fa48("559"), [])));
    return <section className="space-y-8 p-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">{t(stryMutAct_9fa48("560") ? "" : (stryCov_9fa48("560"), 'todos.title'))}</h1>
        <p className="text-muted-foreground">{t(stryMutAct_9fa48("561") ? "" : (stryCov_9fa48("561"), 'todos.subtitle'))}</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <TodoList todos={todos} isLoading={todosQuery.isPending} isError={todosQuery.isError} onRetry={() => {
          if (stryMutAct_9fa48("562")) {
            {}
          } else {
            stryCov_9fa48("562");
            void todosQuery.refetch();
          }
        }} />
        <TodoForm />
      </div>
    </section>;
  }
}
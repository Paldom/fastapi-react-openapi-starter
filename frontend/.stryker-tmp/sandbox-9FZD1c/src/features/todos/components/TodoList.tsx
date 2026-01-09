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
import type { TodoRead } from '@/shared/api/generated/models';
import { Button } from '@/shared/components/Button';
import { EmptyState } from './EmptyState';
import { TodoItem } from './TodoItem';
type TodoListProps = {
  todos: TodoRead[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
};
export function TodoList({
  todos,
  isLoading,
  isError,
  onRetry
}: TodoListProps) {
  if (stryMutAct_9fa48("446")) {
    {}
  } else {
    stryCov_9fa48("446");
    const {
      t
    } = useTranslation();
    if (stryMutAct_9fa48("448") ? false : stryMutAct_9fa48("447") ? true : (stryCov_9fa48("447", "448"), isLoading)) {
      if (stryMutAct_9fa48("449")) {
        {}
      } else {
        stryCov_9fa48("449");
        return <div className="rounded-md border border-dashed border-muted-foreground/40 p-6 text-muted-foreground">
        {t(stryMutAct_9fa48("450") ? "" : (stryCov_9fa48("450"), 'common.loading'))}
      </div>;
      }
    }
    if (stryMutAct_9fa48("452") ? false : stryMutAct_9fa48("451") ? true : (stryCov_9fa48("451", "452"), isError)) {
      if (stryMutAct_9fa48("453")) {
        {}
      } else {
        stryCov_9fa48("453");
        return <div className="rounded-md border border-destructive bg-destructive/10 p-4 text-destructive">
        <p>{t(stryMutAct_9fa48("454") ? "" : (stryCov_9fa48("454"), 'todos.listError'))}</p>
        <Button variant="outline" className="mt-3" onClick={onRetry}>
          {t(stryMutAct_9fa48("455") ? "" : (stryCov_9fa48("455"), 'common.retry'))}
        </Button>
      </div>;
      }
    }
    if (stryMutAct_9fa48("458") ? false : stryMutAct_9fa48("457") ? true : stryMutAct_9fa48("456") ? todos.length : (stryCov_9fa48("456", "457", "458"), !todos.length)) {
      if (stryMutAct_9fa48("459")) {
        {}
      } else {
        stryCov_9fa48("459");
        return <EmptyState />;
      }
    }
    return <ul className="space-y-3" aria-live="polite">
      {todos.map(stryMutAct_9fa48("460") ? () => undefined : (stryCov_9fa48("460"), todo => <li key={todo.id}>
          <TodoItem todo={todo} />
        </li>))}
    </ul>;
  }
}
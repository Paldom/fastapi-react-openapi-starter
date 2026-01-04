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
import { type FormEvent, useMemo, useRef, useState } from 'react';
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';
import { Button } from '@/shared/components/Button';
import { Input } from '@/shared/components/Input';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { TODO_DESCRIPTION_LIMIT } from '../constants';
import { useTodoCreateMutation, useTodoDeleteMutation, useTodoUpdateMutation, useTodosQuery } from '../hooks/use-todos';
import type { Todo } from '../types';
const getCheckboxId = stryMutAct_9fa48("517") ? () => undefined : (stryCov_9fa48("517"), (() => {
  const getCheckboxId = (id: string) => stryMutAct_9fa48("518") ? `` : (stryCov_9fa48("518"), `todo-checkbox-${id}`);
  return getCheckboxId;
})());
const EMPTY_TODOS: Todo[] = stryMutAct_9fa48("519") ? ["Stryker was here"] : (stryCov_9fa48("519"), []);
const scheduleFocus = (callback: () => void) => {
  if (stryMutAct_9fa48("520")) {
    {}
  } else {
    stryCov_9fa48("520");
    if (stryMutAct_9fa48("523") ? typeof window !== 'undefined' : stryMutAct_9fa48("522") ? false : stryMutAct_9fa48("521") ? true : (stryCov_9fa48("521", "522", "523"), typeof window === (stryMutAct_9fa48("524") ? "" : (stryCov_9fa48("524"), 'undefined')))) {
      if (stryMutAct_9fa48("525")) {
        {}
      } else {
        stryCov_9fa48("525");
        return;
      }
    }
    const raf = stryMutAct_9fa48("526") ? window.requestAnimationFrame && ((fn: () => void) => setTimeout(fn, 0)) : (stryCov_9fa48("526"), window.requestAnimationFrame ?? (stryMutAct_9fa48("527") ? () => undefined : (stryCov_9fa48("527"), (fn: () => void) => setTimeout(fn, 0))));
    raf(callback);
  }
};
const validateDescription = (value: string, t: (key: string) => string) => {
  if (stryMutAct_9fa48("528")) {
    {}
  } else {
    stryCov_9fa48("528");
    const trimmed = stryMutAct_9fa48("529") ? value : (stryCov_9fa48("529"), value.trim());
    if (stryMutAct_9fa48("532") ? false : stryMutAct_9fa48("531") ? true : stryMutAct_9fa48("530") ? trimmed : (stryCov_9fa48("530", "531", "532"), !trimmed)) {
      if (stryMutAct_9fa48("533")) {
        {}
      } else {
        stryCov_9fa48("533");
        return t(stryMutAct_9fa48("534") ? "" : (stryCov_9fa48("534"), 'todos.validation.empty'));
      }
    }
    if (stryMutAct_9fa48("538") ? trimmed.length <= TODO_DESCRIPTION_LIMIT : stryMutAct_9fa48("537") ? trimmed.length >= TODO_DESCRIPTION_LIMIT : stryMutAct_9fa48("536") ? false : stryMutAct_9fa48("535") ? true : (stryCov_9fa48("535", "536", "537", "538"), trimmed.length > TODO_DESCRIPTION_LIMIT)) {
      if (stryMutAct_9fa48("539")) {
        {}
      } else {
        stryCov_9fa48("539");
        return t(stryMutAct_9fa48("540") ? "" : (stryCov_9fa48("540"), 'todos.validation.length'));
      }
    }
    return stryMutAct_9fa48("541") ? "Stryker was here!" : (stryCov_9fa48("541"), '');
  }
};
export function TodosPage() {
  if (stryMutAct_9fa48("542")) {
    {}
  } else {
    stryCov_9fa48("542");
    const {
      t
    } = useTranslation();
    const addInputRef = useRef<HTMLInputElement>(null);
    const [draft, setDraft] = useState(stryMutAct_9fa48("543") ? "Stryker was here!" : (stryCov_9fa48("543"), ''));
    const [draftError, setDraftError] = useState(stryMutAct_9fa48("544") ? "Stryker was here!" : (stryCov_9fa48("544"), ''));
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editingValue, setEditingValue] = useState(stryMutAct_9fa48("545") ? "Stryker was here!" : (stryCov_9fa48("545"), ''));
    const [editError, setEditError] = useState(stryMutAct_9fa48("546") ? "Stryker was here!" : (stryCov_9fa48("546"), ''));
    const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
    const [deleteFocusId, setDeleteFocusId] = useState<string | null>(null);
    const todosQuery = useTodosQuery();
    const createMutation = useTodoCreateMutation();
    const updateMutation = useTodoUpdateMutation();
    const deleteMutation = useTodoDeleteMutation();
    const todos = stryMutAct_9fa48("547") ? todosQuery.data && EMPTY_TODOS : (stryCov_9fa48("547"), todosQuery.data ?? EMPTY_TODOS);
    const totalCount = todos.length;
    const completedCount = useMemo(stryMutAct_9fa48("548") ? () => undefined : (stryCov_9fa48("548"), () => stryMutAct_9fa48("549") ? todos.length : (stryCov_9fa48("549"), todos.filter(stryMutAct_9fa48("550") ? () => undefined : (stryCov_9fa48("550"), todo => todo.completed)).length)), stryMutAct_9fa48("551") ? [] : (stryCov_9fa48("551"), [todos]));
    const pendingDeleteTodo = todos.find(stryMutAct_9fa48("552") ? () => undefined : (stryCov_9fa48("552"), todo => stryMutAct_9fa48("555") ? todo.id !== pendingDeleteId : stryMutAct_9fa48("554") ? false : stryMutAct_9fa48("553") ? true : (stryCov_9fa48("553", "554", "555"), todo.id === pendingDeleteId)));
    const isBusy = stryMutAct_9fa48("558") ? (todosQuery.isPending || createMutation.isPending || updateMutation.isPending) && deleteMutation.isPending : stryMutAct_9fa48("557") ? false : stryMutAct_9fa48("556") ? true : (stryCov_9fa48("556", "557", "558"), (stryMutAct_9fa48("560") ? (todosQuery.isPending || createMutation.isPending) && updateMutation.isPending : stryMutAct_9fa48("559") ? false : (stryCov_9fa48("559", "560"), (stryMutAct_9fa48("562") ? todosQuery.isPending && createMutation.isPending : stryMutAct_9fa48("561") ? false : (stryCov_9fa48("561", "562"), todosQuery.isPending || createMutation.isPending)) || updateMutation.isPending)) || deleteMutation.isPending);
    const focusCheckbox = (id: string, fallback?: () => void) => {
      if (stryMutAct_9fa48("563")) {
        {}
      } else {
        stryCov_9fa48("563");
        if (stryMutAct_9fa48("566") ? typeof document !== 'undefined' : stryMutAct_9fa48("565") ? false : stryMutAct_9fa48("564") ? true : (stryCov_9fa48("564", "565", "566"), typeof document === (stryMutAct_9fa48("567") ? "" : (stryCov_9fa48("567"), 'undefined')))) {
          if (stryMutAct_9fa48("568")) {
            {}
          } else {
            stryCov_9fa48("568");
            return;
          }
        }
        scheduleFocus(() => {
          if (stryMutAct_9fa48("569")) {
            {}
          } else {
            stryCov_9fa48("569");
            const checkbox = document.getElementById(getCheckboxId(id));
            if (stryMutAct_9fa48("571") ? false : stryMutAct_9fa48("570") ? true : (stryCov_9fa48("570", "571"), checkbox instanceof HTMLElement)) {
              if (stryMutAct_9fa48("572")) {
                {}
              } else {
                stryCov_9fa48("572");
                checkbox.focus();
                return;
              }
            }
            stryMutAct_9fa48("573") ? fallback() : (stryCov_9fa48("573"), fallback?.());
          }
        });
      }
    };
    const handleDraftChange = (value: string) => {
      if (stryMutAct_9fa48("574")) {
        {}
      } else {
        stryCov_9fa48("574");
        setDraft(value);
        if (stryMutAct_9fa48("576") ? false : stryMutAct_9fa48("575") ? true : (stryCov_9fa48("575", "576"), draftError)) {
          if (stryMutAct_9fa48("577")) {
            {}
          } else {
            stryCov_9fa48("577");
            setDraftError(stryMutAct_9fa48("578") ? "Stryker was here!" : (stryCov_9fa48("578"), ''));
          }
        }
        if (stryMutAct_9fa48("580") ? false : stryMutAct_9fa48("579") ? true : (stryCov_9fa48("579", "580"), createMutation.isError)) {
          if (stryMutAct_9fa48("581")) {
            {}
          } else {
            stryCov_9fa48("581");
            createMutation.reset();
          }
        }
      }
    };
    const handleAddSubmit = async (event: FormEvent<HTMLFormElement>) => {
      if (stryMutAct_9fa48("582")) {
        {}
      } else {
        stryCov_9fa48("582");
        event.preventDefault();
        const error = validateDescription(draft, t);
        if (stryMutAct_9fa48("584") ? false : stryMutAct_9fa48("583") ? true : (stryCov_9fa48("583", "584"), error)) {
          if (stryMutAct_9fa48("585")) {
            {}
          } else {
            stryCov_9fa48("585");
            setDraftError(error);
            return;
          }
        }
        try {
          if (stryMutAct_9fa48("586")) {
            {}
          } else {
            stryCov_9fa48("586");
            await createMutation.mutateAsync(stryMutAct_9fa48("587") ? {} : (stryCov_9fa48("587"), {
              description: stryMutAct_9fa48("588") ? draft : (stryCov_9fa48("588"), draft.trim())
            }));
            setDraft(stryMutAct_9fa48("589") ? "Stryker was here!" : (stryCov_9fa48("589"), ''));
            setDraftError(stryMutAct_9fa48("590") ? "Stryker was here!" : (stryCov_9fa48("590"), ''));
            scheduleFocus(stryMutAct_9fa48("591") ? () => undefined : (stryCov_9fa48("591"), () => stryMutAct_9fa48("592") ? addInputRef.current.focus() : (stryCov_9fa48("592"), addInputRef.current?.focus())));
          }
        } catch {
          if (stryMutAct_9fa48("593")) {
            {}
          } else {
            stryCov_9fa48("593");
            setDraftError(t(stryMutAct_9fa48("594") ? "" : (stryCov_9fa48("594"), 'common.error')));
          }
        }
      }
    };
    const startEditing = (todo: Todo) => {
      if (stryMutAct_9fa48("595")) {
        {}
      } else {
        stryCov_9fa48("595");
        setEditingId(todo.id);
        setEditingValue(todo.description);
        setEditError(stryMutAct_9fa48("596") ? "Stryker was here!" : (stryCov_9fa48("596"), ''));
      }
    };
    const cancelEditing = () => {
      if (stryMutAct_9fa48("597")) {
        {}
      } else {
        stryCov_9fa48("597");
        if (stryMutAct_9fa48("599") ? false : stryMutAct_9fa48("598") ? true : (stryCov_9fa48("598", "599"), editingId)) {
          if (stryMutAct_9fa48("600")) {
            {}
          } else {
            stryCov_9fa48("600");
            focusCheckbox(editingId);
          }
        }
        setEditingId(null);
        setEditingValue(stryMutAct_9fa48("601") ? "Stryker was here!" : (stryCov_9fa48("601"), ''));
        setEditError(stryMutAct_9fa48("602") ? "Stryker was here!" : (stryCov_9fa48("602"), ''));
        updateMutation.reset();
      }
    };
    const saveEditing = async () => {
      if (stryMutAct_9fa48("603")) {
        {}
      } else {
        stryCov_9fa48("603");
        if (stryMutAct_9fa48("606") ? false : stryMutAct_9fa48("605") ? true : stryMutAct_9fa48("604") ? editingId : (stryCov_9fa48("604", "605", "606"), !editingId)) {
          if (stryMutAct_9fa48("607")) {
            {}
          } else {
            stryCov_9fa48("607");
            return;
          }
        }
        const error = validateDescription(editingValue, t);
        if (stryMutAct_9fa48("609") ? false : stryMutAct_9fa48("608") ? true : (stryCov_9fa48("608", "609"), error)) {
          if (stryMutAct_9fa48("610")) {
            {}
          } else {
            stryCov_9fa48("610");
            setEditError(error);
            return;
          }
        }
        try {
          if (stryMutAct_9fa48("611")) {
            {}
          } else {
            stryCov_9fa48("611");
            await updateMutation.mutateAsync(stryMutAct_9fa48("612") ? {} : (stryCov_9fa48("612"), {
              id: editingId,
              description: stryMutAct_9fa48("613") ? editingValue : (stryCov_9fa48("613"), editingValue.trim())
            }));
            const savedId = editingId;
            setEditingId(null);
            setEditingValue(stryMutAct_9fa48("614") ? "Stryker was here!" : (stryCov_9fa48("614"), ''));
            setEditError(stryMutAct_9fa48("615") ? "Stryker was here!" : (stryCov_9fa48("615"), ''));
            focusCheckbox(savedId);
          }
        } catch {
          if (stryMutAct_9fa48("616")) {
            {}
          } else {
            stryCov_9fa48("616");
            setEditError(t(stryMutAct_9fa48("617") ? "" : (stryCov_9fa48("617"), 'common.error')));
          }
        }
      }
    };
    const handleToggle = async (todo: Todo) => {
      if (stryMutAct_9fa48("618")) {
        {}
      } else {
        stryCov_9fa48("618");
        try {
          if (stryMutAct_9fa48("619")) {
            {}
          } else {
            stryCov_9fa48("619");
            await updateMutation.mutateAsync(stryMutAct_9fa48("620") ? {} : (stryCov_9fa48("620"), {
              id: todo.id,
              completed: stryMutAct_9fa48("621") ? todo.completed : (stryCov_9fa48("621"), !todo.completed)
            }));
          }
        } catch {
          // Mutation error is surfaced via banner state.
        }
      }
    };
    const handleDelete = (todoId: string) => {
      if (stryMutAct_9fa48("622")) {
        {}
      } else {
        stryCov_9fa48("622");
        setPendingDeleteId(todoId);
        const index = todos.findIndex(stryMutAct_9fa48("623") ? () => undefined : (stryCov_9fa48("623"), todo => stryMutAct_9fa48("626") ? todo.id !== todoId : stryMutAct_9fa48("625") ? false : stryMutAct_9fa48("624") ? true : (stryCov_9fa48("624", "625", "626"), todo.id === todoId)));
        if (stryMutAct_9fa48("629") ? index !== -1 : stryMutAct_9fa48("628") ? false : stryMutAct_9fa48("627") ? true : (stryCov_9fa48("627", "628", "629"), index === (stryMutAct_9fa48("630") ? +1 : (stryCov_9fa48("630"), -1)))) {
          if (stryMutAct_9fa48("631")) {
            {}
          } else {
            stryCov_9fa48("631");
            setDeleteFocusId(null);
            return;
          }
        }
        const nextTodo = stryMutAct_9fa48("632") ? todos[index + 1] && todos[index - 1] : (stryCov_9fa48("632"), todos[stryMutAct_9fa48("633") ? index - 1 : (stryCov_9fa48("633"), index + 1)] ?? todos[stryMutAct_9fa48("634") ? index + 1 : (stryCov_9fa48("634"), index - 1)]);
        setDeleteFocusId(nextTodo ? nextTodo.id : null);
      }
    };
    const confirmDelete = async () => {
      if (stryMutAct_9fa48("635")) {
        {}
      } else {
        stryCov_9fa48("635");
        if (stryMutAct_9fa48("638") ? false : stryMutAct_9fa48("637") ? true : stryMutAct_9fa48("636") ? pendingDeleteId : (stryCov_9fa48("636", "637", "638"), !pendingDeleteId)) {
          if (stryMutAct_9fa48("639")) {
            {}
          } else {
            stryCov_9fa48("639");
            return;
          }
        }
        const focusId = deleteFocusId;
        try {
          if (stryMutAct_9fa48("640")) {
            {}
          } else {
            stryCov_9fa48("640");
            await deleteMutation.mutateAsync(stryMutAct_9fa48("641") ? {} : (stryCov_9fa48("641"), {
              id: pendingDeleteId
            }));
            setPendingDeleteId(null);
            setDeleteFocusId(null);
            if (stryMutAct_9fa48("643") ? false : stryMutAct_9fa48("642") ? true : (stryCov_9fa48("642", "643"), focusId)) {
              if (stryMutAct_9fa48("644")) {
                {}
              } else {
                stryCov_9fa48("644");
                focusCheckbox(focusId, stryMutAct_9fa48("645") ? () => undefined : (stryCov_9fa48("645"), () => stryMutAct_9fa48("646") ? addInputRef.current.focus() : (stryCov_9fa48("646"), addInputRef.current?.focus())));
              }
            } else {
              if (stryMutAct_9fa48("647")) {
                {}
              } else {
                stryCov_9fa48("647");
                scheduleFocus(stryMutAct_9fa48("648") ? () => undefined : (stryCov_9fa48("648"), () => stryMutAct_9fa48("649") ? addInputRef.current.focus() : (stryCov_9fa48("649"), addInputRef.current?.focus())));
              }
            }
          }
        } catch {
          // Leave dialog open to allow retry.
        }
      }
    };
    const closeDeleteDialog = () => {
      if (stryMutAct_9fa48("650")) {
        {}
      } else {
        stryCov_9fa48("650");
        setPendingDeleteId(null);
        setDeleteFocusId(null);
      }
    };
    const renderTodoRow = (todo: Todo) => {
      if (stryMutAct_9fa48("651")) {
        {}
      } else {
        stryCov_9fa48("651");
        const isEditing = stryMutAct_9fa48("654") ? editingId !== todo.id : stryMutAct_9fa48("653") ? false : stryMutAct_9fa48("652") ? true : (stryCov_9fa48("652", "653", "654"), editingId === todo.id);
        const checkboxId = getCheckboxId(todo.id);
        const menuButtonLabel = t(stryMutAct_9fa48("655") ? "" : (stryCov_9fa48("655"), 'todos.actions'));
        return <li key={todo.id} className={cn(stryMutAct_9fa48("656") ? "" : (stryCov_9fa48("656"), 'flex items-start justify-between gap-3 rounded-md border bg-card p-3 shadow-sm'), (stryMutAct_9fa48("659") ? todo.completed || !isEditing : stryMutAct_9fa48("658") ? false : stryMutAct_9fa48("657") ? true : (stryCov_9fa48("657", "658", "659"), todo.completed && (stryMutAct_9fa48("660") ? isEditing : (stryCov_9fa48("660"), !isEditing)))) ? stryMutAct_9fa48("661") ? "" : (stryCov_9fa48("661"), 'opacity-80') : stryMutAct_9fa48("662") ? "Stryker was here!" : (stryCov_9fa48("662"), ''))}>
        <div className="flex flex-1 items-start gap-3">
          <input id={checkboxId} type="checkbox" className="mt-1 h-4 w-4 rounded border-input text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" checked={todo.completed} onChange={stryMutAct_9fa48("663") ? () => undefined : (stryCov_9fa48("663"), () => handleToggle(todo))} disabled={stryMutAct_9fa48("666") ? isBusy && isEditing : stryMutAct_9fa48("665") ? false : stryMutAct_9fa48("664") ? true : (stryCov_9fa48("664", "665", "666"), isBusy || isEditing)} />
          <div className="flex-1">
            {isEditing ? <div className="space-y-2">
                <label htmlFor={stryMutAct_9fa48("667") ? `` : (stryCov_9fa48("667"), `${checkboxId}-edit`)} className="sr-only">
                  {t(stryMutAct_9fa48("668") ? "" : (stryCov_9fa48("668"), 'todos.editLabel'))}
                </label>
                <Input id={stryMutAct_9fa48("669") ? `` : (stryCov_9fa48("669"), `${checkboxId}-edit`)} value={editingValue} onChange={event => {
                  if (stryMutAct_9fa48("670")) {
                    {}
                  } else {
                    stryCov_9fa48("670");
                    setEditingValue(event.target.value);
                    if (stryMutAct_9fa48("672") ? false : stryMutAct_9fa48("671") ? true : (stryCov_9fa48("671", "672"), editError)) {
                      if (stryMutAct_9fa48("673")) {
                        {}
                      } else {
                        stryCov_9fa48("673");
                        setEditError(stryMutAct_9fa48("674") ? "Stryker was here!" : (stryCov_9fa48("674"), ''));
                      }
                    }
                    if (stryMutAct_9fa48("676") ? false : stryMutAct_9fa48("675") ? true : (stryCov_9fa48("675", "676"), updateMutation.isError)) {
                      if (stryMutAct_9fa48("677")) {
                        {}
                      } else {
                        stryCov_9fa48("677");
                        updateMutation.reset();
                      }
                    }
                  }
                }} onKeyDown={event => {
                  if (stryMutAct_9fa48("678")) {
                    {}
                  } else {
                    stryCov_9fa48("678");
                    if (stryMutAct_9fa48("681") ? event.key !== 'Enter' : stryMutAct_9fa48("680") ? false : stryMutAct_9fa48("679") ? true : (stryCov_9fa48("679", "680", "681"), event.key === (stryMutAct_9fa48("682") ? "" : (stryCov_9fa48("682"), 'Enter')))) {
                      if (stryMutAct_9fa48("683")) {
                        {}
                      } else {
                        stryCov_9fa48("683");
                        event.preventDefault();
                        void saveEditing();
                      }
                    }
                    if (stryMutAct_9fa48("686") ? event.key !== 'Escape' : stryMutAct_9fa48("685") ? false : stryMutAct_9fa48("684") ? true : (stryCov_9fa48("684", "685", "686"), event.key === (stryMutAct_9fa48("687") ? "" : (stryCov_9fa48("687"), 'Escape')))) {
                      if (stryMutAct_9fa48("688")) {
                        {}
                      } else {
                        stryCov_9fa48("688");
                        event.preventDefault();
                        cancelEditing();
                      }
                    }
                  }
                }} className="min-h-[2.5rem]" disabled={updateMutation.isPending} autoFocus />
                <div className="flex flex-wrap items-center gap-2">
                  <Button type="button" size="sm" onClick={stryMutAct_9fa48("689") ? () => undefined : (stryCov_9fa48("689"), () => void saveEditing())} disabled={updateMutation.isPending}>
                    {t(stryMutAct_9fa48("690") ? "" : (stryCov_9fa48("690"), 'todos.save'))}
                  </Button>
                  <Button type="button" size="sm" variant="ghost" onClick={cancelEditing}>
                    {t(stryMutAct_9fa48("691") ? "" : (stryCov_9fa48("691"), 'todos.cancel'))}
                  </Button>
                  {editError ? <span className="text-xs text-destructive" role="alert">
                      {editError}
                    </span> : null}
                </div>
              </div> : <label htmlFor={checkboxId} className={cn(stryMutAct_9fa48("692") ? "" : (stryCov_9fa48("692"), 'block cursor-pointer break-words text-sm leading-relaxed'), todo.completed ? stryMutAct_9fa48("693") ? "" : (stryCov_9fa48("693"), 'text-muted-foreground line-through') : stryMutAct_9fa48("694") ? "" : (stryCov_9fa48("694"), 'text-foreground'))}>
                {todo.description}
              </label>}
          </div>
        </div>

        {(stryMutAct_9fa48("695") ? isEditing : (stryCov_9fa48("695"), !isEditing)) ? <details className="relative">
            <summary aria-label={menuButtonLabel} className="list-none rounded-md p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <MoreHorizontal className="h-4 w-4" aria-hidden />
            </summary>
            <div className="absolute right-0 mt-2 w-32 rounded-md border bg-card p-1 text-card-foreground shadow-md">
              <button type="button" className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm hover:bg-accent" onClick={event => {
                if (stryMutAct_9fa48("696")) {
                  {}
                } else {
                  stryCov_9fa48("696");
                  const details = event.currentTarget.closest(stryMutAct_9fa48("697") ? "" : (stryCov_9fa48("697"), 'details'));
                  if (stryMutAct_9fa48("699") ? false : stryMutAct_9fa48("698") ? true : (stryCov_9fa48("698", "699"), details)) {
                    if (stryMutAct_9fa48("700")) {
                      {}
                    } else {
                      stryCov_9fa48("700");
                      details.removeAttribute(stryMutAct_9fa48("701") ? "" : (stryCov_9fa48("701"), 'open'));
                    }
                  }
                  startEditing(todo);
                }
              }}>
                <Pencil className="h-4 w-4" aria-hidden />
                {t(stryMutAct_9fa48("702") ? "" : (stryCov_9fa48("702"), 'todos.edit'))}
              </button>
              <button type="button" className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm text-destructive hover:bg-destructive/10" onClick={event => {
                if (stryMutAct_9fa48("703")) {
                  {}
                } else {
                  stryCov_9fa48("703");
                  const details = event.currentTarget.closest(stryMutAct_9fa48("704") ? "" : (stryCov_9fa48("704"), 'details'));
                  if (stryMutAct_9fa48("706") ? false : stryMutAct_9fa48("705") ? true : (stryCov_9fa48("705", "706"), details)) {
                    if (stryMutAct_9fa48("707")) {
                      {}
                    } else {
                      stryCov_9fa48("707");
                      details.removeAttribute(stryMutAct_9fa48("708") ? "" : (stryCov_9fa48("708"), 'open'));
                    }
                  }
                  handleDelete(todo.id);
                }
              }}>
                <Trash2 className="h-4 w-4" aria-hidden />
                {t(stryMutAct_9fa48("709") ? "" : (stryCov_9fa48("709"), 'todos.delete'))}
              </button>
            </div>
          </details> : null}
      </li>;
      }
    };
    return <section className="space-y-6 p-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">{t(stryMutAct_9fa48("710") ? "" : (stryCov_9fa48("710"), 'todos.title'))}</h1>
        <p className="text-muted-foreground">{t(stryMutAct_9fa48("711") ? "" : (stryCov_9fa48("711"), 'todos.subtitle'))}</p>
        <p className="text-sm text-muted-foreground">
          {t(stryMutAct_9fa48("712") ? "" : (stryCov_9fa48("712"), 'todos.count'), stryMutAct_9fa48("713") ? {} : (stryCov_9fa48("713"), {
            total: totalCount,
            completed: completedCount
          }))}
        </p>
      </header>

      <form className="space-y-2" onSubmit={handleAddSubmit} aria-label={t(stryMutAct_9fa48("714") ? "" : (stryCov_9fa48("714"), 'todos.addLabel'))}>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
          <div className="flex-1">
            <label htmlFor="todo-input" className="sr-only">
              {t(stryMutAct_9fa48("715") ? "" : (stryCov_9fa48("715"), 'todos.addLabel'))}
            </label>
            <Input id="todo-input" ref={addInputRef} placeholder={t(stryMutAct_9fa48("716") ? "" : (stryCov_9fa48("716"), 'todos.addPlaceholder'))} value={draft} onChange={stryMutAct_9fa48("717") ? () => undefined : (stryCov_9fa48("717"), event => handleDraftChange(event.target.value))} disabled={todosQuery.isPending} autoFocus />
            <div className="mt-1 flex items-center justify-between">
              <span className={cn(stryMutAct_9fa48("718") ? "" : (stryCov_9fa48("718"), 'text-xs'), (stryMutAct_9fa48("722") ? draft.length <= TODO_DESCRIPTION_LIMIT : stryMutAct_9fa48("721") ? draft.length >= TODO_DESCRIPTION_LIMIT : stryMutAct_9fa48("720") ? false : stryMutAct_9fa48("719") ? true : (stryCov_9fa48("719", "720", "721", "722"), draft.length > TODO_DESCRIPTION_LIMIT)) ? stryMutAct_9fa48("723") ? "" : (stryCov_9fa48("723"), 'text-destructive') : stryMutAct_9fa48("724") ? "" : (stryCov_9fa48("724"), 'text-muted-foreground'))}>
                {draft.length}/{TODO_DESCRIPTION_LIMIT}
              </span>
              {draftError ? <span className="text-xs text-destructive" role="alert">
                  {draftError}
                </span> : null}
            </div>
          </div>
          <Button type="submit" disabled={isBusy}>
            {createMutation.isPending ? t(stryMutAct_9fa48("725") ? "" : (stryCov_9fa48("725"), 'todos.adding')) : t(stryMutAct_9fa48("726") ? "" : (stryCov_9fa48("726"), 'todos.add'))}
          </Button>
        </div>
        {(stryMutAct_9fa48("729") ? createMutation.isError || !draftError : stryMutAct_9fa48("728") ? false : stryMutAct_9fa48("727") ? true : (stryCov_9fa48("727", "728", "729"), createMutation.isError && (stryMutAct_9fa48("730") ? draftError : (stryCov_9fa48("730"), !draftError)))) ? <p className="text-xs text-destructive" role="alert">
            {t(stryMutAct_9fa48("731") ? "" : (stryCov_9fa48("731"), 'common.error'))}
          </p> : null}
      </form>

      {todosQuery.isPending ? <div className="space-y-3">
          {Array.from(stryMutAct_9fa48("732") ? {} : (stryCov_9fa48("732"), {
          length: 3
        })).map(stryMutAct_9fa48("733") ? () => undefined : (stryCov_9fa48("733"), (_, index) => <div key={stryMutAct_9fa48("734") ? `` : (stryCov_9fa48("734"), `todo-skeleton-${index}`)} className="h-14 animate-pulse rounded-md border bg-muted/40" />))}
        </div> : null}

      {todosQuery.isError ? <div className="rounded-md border border-destructive bg-destructive/10 p-4 text-destructive">
          <p>{t(stryMutAct_9fa48("735") ? "" : (stryCov_9fa48("735"), 'todos.error'))}</p>
          <Button variant="outline" className="mt-3" onClick={stryMutAct_9fa48("736") ? () => undefined : (stryCov_9fa48("736"), () => void todosQuery.refetch())}>
            {t(stryMutAct_9fa48("737") ? "" : (stryCov_9fa48("737"), 'common.retry'))}
          </Button>
        </div> : null}

      {(stryMutAct_9fa48("740") ? !todosQuery.isPending && !todosQuery.isError || todos.length === 0 : stryMutAct_9fa48("739") ? false : stryMutAct_9fa48("738") ? true : (stryCov_9fa48("738", "739", "740"), (stryMutAct_9fa48("742") ? !todosQuery.isPending || !todosQuery.isError : stryMutAct_9fa48("741") ? true : (stryCov_9fa48("741", "742"), (stryMutAct_9fa48("743") ? todosQuery.isPending : (stryCov_9fa48("743"), !todosQuery.isPending)) && (stryMutAct_9fa48("744") ? todosQuery.isError : (stryCov_9fa48("744"), !todosQuery.isError)))) && (stryMutAct_9fa48("746") ? todos.length !== 0 : stryMutAct_9fa48("745") ? true : (stryCov_9fa48("745", "746"), todos.length === 0)))) ? <div className="rounded-md border border-dashed border-muted-foreground/40 p-6 text-center text-muted-foreground">
          {t(stryMutAct_9fa48("747") ? "" : (stryCov_9fa48("747"), 'todos.empty'))}
        </div> : null}

      {(stryMutAct_9fa48("750") ? !todosQuery.isPending && !todosQuery.isError || todos.length > 0 : stryMutAct_9fa48("749") ? false : stryMutAct_9fa48("748") ? true : (stryCov_9fa48("748", "749", "750"), (stryMutAct_9fa48("752") ? !todosQuery.isPending || !todosQuery.isError : stryMutAct_9fa48("751") ? true : (stryCov_9fa48("751", "752"), (stryMutAct_9fa48("753") ? todosQuery.isPending : (stryCov_9fa48("753"), !todosQuery.isPending)) && (stryMutAct_9fa48("754") ? todosQuery.isError : (stryCov_9fa48("754"), !todosQuery.isError)))) && (stryMutAct_9fa48("757") ? todos.length <= 0 : stryMutAct_9fa48("756") ? todos.length >= 0 : stryMutAct_9fa48("755") ? true : (stryCov_9fa48("755", "756", "757"), todos.length > 0)))) ? <ul className="space-y-3" aria-live="polite">
          {todos.map(renderTodoRow)}
        </ul> : null}

      <ConfirmDialog open={Boolean(pendingDeleteTodo)} title={t(stryMutAct_9fa48("758") ? "" : (stryCov_9fa48("758"), 'todos.deleteTitle'))} description={t(stryMutAct_9fa48("759") ? "" : (stryCov_9fa48("759"), 'todos.deleteDescription'))} confirmLabel={t(stryMutAct_9fa48("760") ? "" : (stryCov_9fa48("760"), 'todos.deleteConfirm'))} cancelLabel={t(stryMutAct_9fa48("761") ? "" : (stryCov_9fa48("761"), 'todos.cancel'))} isConfirming={deleteMutation.isPending} onCancel={closeDeleteDialog} onConfirm={stryMutAct_9fa48("762") ? () => undefined : (stryCov_9fa48("762"), () => void confirmDelete())} />
    </section>;
  }
}
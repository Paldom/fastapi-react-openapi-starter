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
import { useEffect, useState, type FormEvent } from 'react';
import { Check, Pencil, Trash2, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';
import type { TodoRead } from '@/shared/api/generated/models';
import { Button } from '@/shared/components/Button';
import { Card, CardContent } from '@/shared/components/Card';
import { Input } from '@/shared/components/Input';
import { cn } from '@/lib/utils';
import { useTodosDeleteMutation, useTodosUpdateMutation } from '../hooks/use-todos';
import { DeleteConfirmDialog } from './DeleteConfirmDialog';
type TodoItemProps = {
  todo: TodoRead;
};
const buildSchema = stryMutAct_9fa48("373") ? () => undefined : (stryCov_9fa48("373"), (() => {
  const buildSchema = (requiredMessage: string, maxMessage: string) => stryMutAct_9fa48("376") ? z.string().min(1, requiredMessage).max(500, maxMessage) : stryMutAct_9fa48("375") ? z.string().trim().max(1, requiredMessage).max(500, maxMessage) : stryMutAct_9fa48("374") ? z.string().trim().min(1, requiredMessage).min(500, maxMessage) : (stryCov_9fa48("374", "375", "376"), z.string().trim().min(1, requiredMessage).max(500, maxMessage));
  return buildSchema;
})());
export function TodoItem({
  todo
}: TodoItemProps) {
  if (stryMutAct_9fa48("377")) {
    {}
  } else {
    stryCov_9fa48("377");
    const {
      t
    } = useTranslation();
    const updateMutation = useTodosUpdateMutation();
    const deleteMutation = useTodosDeleteMutation();
    const [isEditing, setIsEditing] = useState(stryMutAct_9fa48("378") ? true : (stryCov_9fa48("378"), false));
    const [draft, setDraft] = useState(todo.description);
    const [editError, setEditError] = useState<string | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(stryMutAct_9fa48("379") ? true : (stryCov_9fa48("379"), false));
    useEffect(() => {
      if (stryMutAct_9fa48("380")) {
        {}
      } else {
        stryCov_9fa48("380");
        if (stryMutAct_9fa48("383") ? false : stryMutAct_9fa48("382") ? true : stryMutAct_9fa48("381") ? isEditing : (stryCov_9fa48("381", "382", "383"), !isEditing)) {
          if (stryMutAct_9fa48("384")) {
            {}
          } else {
            stryCov_9fa48("384");
            setDraft(todo.description);
          }
        }
      }
    }, stryMutAct_9fa48("385") ? [] : (stryCov_9fa48("385"), [isEditing, todo.description]));
    const updateErrorMessage = stryMutAct_9fa48("386") ? editError && (updateMutation.isError ? t('todos.updateError') : null) : (stryCov_9fa48("386"), editError ?? (updateMutation.isError ? t(stryMutAct_9fa48("387") ? "" : (stryCov_9fa48("387"), 'todos.updateError')) : null));
    const deleteErrorMessage = deleteMutation.isError ? t(stryMutAct_9fa48("388") ? "" : (stryCov_9fa48("388"), 'todos.deleteError')) : null;
    const isBusy = stryMutAct_9fa48("391") ? updateMutation.isPending && deleteMutation.isPending : stryMutAct_9fa48("390") ? false : stryMutAct_9fa48("389") ? true : (stryCov_9fa48("389", "390", "391"), updateMutation.isPending || deleteMutation.isPending);
    const handleToggle = () => {
      if (stryMutAct_9fa48("392")) {
        {}
      } else {
        stryCov_9fa48("392");
        updateMutation.reset();
        updateMutation.mutate(todo.id, stryMutAct_9fa48("393") ? {} : (stryCov_9fa48("393"), {
          is_completed: stryMutAct_9fa48("394") ? todo.is_completed : (stryCov_9fa48("394"), !todo.is_completed)
        }));
      }
    };
    const startEditing = () => {
      if (stryMutAct_9fa48("395")) {
        {}
      } else {
        stryCov_9fa48("395");
        updateMutation.reset();
        setEditError(null);
        setDraft(todo.description);
        setIsEditing(stryMutAct_9fa48("396") ? false : (stryCov_9fa48("396"), true));
      }
    };
    const cancelEditing = () => {
      if (stryMutAct_9fa48("397")) {
        {}
      } else {
        stryCov_9fa48("397");
        setEditError(null);
        setIsEditing(stryMutAct_9fa48("398") ? true : (stryCov_9fa48("398"), false));
        setDraft(todo.description);
      }
    };
    const handleSave = async (event: FormEvent<HTMLFormElement>) => {
      if (stryMutAct_9fa48("399")) {
        {}
      } else {
        stryCov_9fa48("399");
        event.preventDefault();
        updateMutation.reset();
        const schema = buildSchema(t(stryMutAct_9fa48("400") ? "" : (stryCov_9fa48("400"), 'todos.validation.required')), t(stryMutAct_9fa48("401") ? "" : (stryCov_9fa48("401"), 'todos.validation.max')));
        const result = schema.safeParse(draft);
        if (stryMutAct_9fa48("404") ? false : stryMutAct_9fa48("403") ? true : stryMutAct_9fa48("402") ? result.success : (stryCov_9fa48("402", "403", "404"), !result.success)) {
          if (stryMutAct_9fa48("405")) {
            {}
          } else {
            stryCov_9fa48("405");
            setEditError(stryMutAct_9fa48("406") ? result.error.issues[0]?.message && t('todos.validation.required') : (stryCov_9fa48("406"), (stryMutAct_9fa48("407") ? result.error.issues[0].message : (stryCov_9fa48("407"), result.error.issues[0]?.message)) ?? t(stryMutAct_9fa48("408") ? "" : (stryCov_9fa48("408"), 'todos.validation.required'))));
            return;
          }
        }
        const nextDescription = result.data;
        if (stryMutAct_9fa48("411") ? nextDescription !== todo.description : stryMutAct_9fa48("410") ? false : stryMutAct_9fa48("409") ? true : (stryCov_9fa48("409", "410", "411"), nextDescription === todo.description)) {
          if (stryMutAct_9fa48("412")) {
            {}
          } else {
            stryCov_9fa48("412");
            cancelEditing();
            return;
          }
        }
        try {
          if (stryMutAct_9fa48("413")) {
            {}
          } else {
            stryCov_9fa48("413");
            await updateMutation.mutateAsync(todo.id, stryMutAct_9fa48("414") ? {} : (stryCov_9fa48("414"), {
              description: nextDescription
            }));
            setEditError(null);
            setIsEditing(stryMutAct_9fa48("415") ? true : (stryCov_9fa48("415"), false));
          }
        } catch {
          if (stryMutAct_9fa48("416")) {
            {}
          } else {
            stryCov_9fa48("416");
            setEditError(t(stryMutAct_9fa48("417") ? "" : (stryCov_9fa48("417"), 'todos.updateError')));
          }
        }
      }
    };
    const handleDelete = async () => {
      if (stryMutAct_9fa48("418")) {
        {}
      } else {
        stryCov_9fa48("418");
        deleteMutation.reset();
        try {
          if (stryMutAct_9fa48("419")) {
            {}
          } else {
            stryCov_9fa48("419");
            await deleteMutation.mutateAsync(todo.id);
            setIsDialogOpen(stryMutAct_9fa48("420") ? true : (stryCov_9fa48("420"), false));
          }
        } catch {
          // Error message rendered below
        }
      }
    };
    return <>
      <Card>
        <CardContent className="py-4">
          {isEditing ? <form onSubmit={handleSave} className="space-y-3">
              <div className="flex items-start gap-3">
                <input type="checkbox" className="mt-1 h-4 w-4 rounded border border-input text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" checked={todo.is_completed} onChange={handleToggle} disabled={isBusy} aria-label={todo.is_completed ? t(stryMutAct_9fa48("421") ? "" : (stryCov_9fa48("421"), 'todos.markIncomplete')) : t(stryMutAct_9fa48("422") ? "" : (stryCov_9fa48("422"), 'todos.markComplete'))} />
                <div className="flex-1">
                  <label htmlFor={stryMutAct_9fa48("423") ? `` : (stryCov_9fa48("423"), `todo-edit-${todo.id}`)} className="sr-only">
                    {t(stryMutAct_9fa48("424") ? "" : (stryCov_9fa48("424"), 'todos.editLabel'))}
                  </label>
                  <Input id={stryMutAct_9fa48("425") ? `` : (stryCov_9fa48("425"), `todo-edit-${todo.id}`)} value={draft} onChange={stryMutAct_9fa48("426") ? () => undefined : (stryCov_9fa48("426"), event => setDraft(event.target.value))} maxLength={500} aria-invalid={Boolean(updateErrorMessage)} aria-describedby={updateErrorMessage ? stryMutAct_9fa48("427") ? `` : (stryCov_9fa48("427"), `todo-edit-error-${todo.id}`) : undefined} disabled={isBusy} autoFocus />
                </div>
              </div>

              {updateErrorMessage ? <p id={stryMutAct_9fa48("428") ? `` : (stryCov_9fa48("428"), `todo-edit-error-${todo.id}`)} role="alert" className="text-sm text-destructive">
                  {updateErrorMessage}
                </p> : null}

              <div className="flex flex-wrap gap-2">
                <Button type="submit" disabled={isBusy}>
                  <Check className="h-4 w-4" aria-hidden />
                  {t(stryMutAct_9fa48("429") ? "" : (stryCov_9fa48("429"), 'todos.save'))}
                </Button>
                <Button type="button" variant="outline" onClick={cancelEditing} disabled={isBusy}>
                  <X className="h-4 w-4" aria-hidden />
                  {t(stryMutAct_9fa48("430") ? "" : (stryCov_9fa48("430"), 'common.cancel'))}
                </Button>
              </div>
            </form> : <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div className="flex flex-1 items-start gap-3">
                <input type="checkbox" className="mt-1 h-4 w-4 rounded border border-input text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" checked={todo.is_completed} onChange={handleToggle} disabled={isBusy} aria-label={todo.is_completed ? t(stryMutAct_9fa48("431") ? "" : (stryCov_9fa48("431"), 'todos.markIncomplete')) : t(stryMutAct_9fa48("432") ? "" : (stryCov_9fa48("432"), 'todos.markComplete'))} />
                <p className={cn(stryMutAct_9fa48("433") ? "" : (stryCov_9fa48("433"), 'text-sm leading-relaxed'), stryMutAct_9fa48("436") ? todo.is_completed || 'text-muted-foreground line-through' : stryMutAct_9fa48("435") ? false : stryMutAct_9fa48("434") ? true : (stryCov_9fa48("434", "435", "436"), todo.is_completed && (stryMutAct_9fa48("437") ? "" : (stryCov_9fa48("437"), 'text-muted-foreground line-through'))))}>
                  {todo.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button type="button" variant="ghost" size="sm" onClick={startEditing}>
                  <Pencil className="h-4 w-4" aria-hidden />
                  {t(stryMutAct_9fa48("438") ? "" : (stryCov_9fa48("438"), 'todos.edit'))}
                </Button>
                <Button type="button" variant="ghost" size="sm" onClick={stryMutAct_9fa48("439") ? () => undefined : (stryCov_9fa48("439"), () => setIsDialogOpen(stryMutAct_9fa48("440") ? false : (stryCov_9fa48("440"), true)))}>
                  <Trash2 className="h-4 w-4" aria-hidden />
                  {t(stryMutAct_9fa48("441") ? "" : (stryCov_9fa48("441"), 'todos.delete'))}
                </Button>
              </div>
            </div>}

          {(stryMutAct_9fa48("444") ? !isEditing || updateErrorMessage : stryMutAct_9fa48("443") ? false : stryMutAct_9fa48("442") ? true : (stryCov_9fa48("442", "443", "444"), (stryMutAct_9fa48("445") ? isEditing : (stryCov_9fa48("445"), !isEditing)) && updateErrorMessage)) ? <p role="alert" className="mt-3 text-sm text-destructive">
              {updateErrorMessage}
            </p> : null}

          {deleteErrorMessage ? <p role="alert" className="mt-3 text-sm text-destructive">
              {deleteErrorMessage}
            </p> : null}
        </CardContent>
      </Card>

      <DeleteConfirmDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} onConfirm={handleDelete} todoDescription={todo.description} isPending={deleteMutation.isPending} />
    </>;
  }
}
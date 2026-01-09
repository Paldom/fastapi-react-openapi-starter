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
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/Card';
import { Input } from '@/shared/components/Input';
import { Button } from '@/shared/components/Button';
import { useTodosCreateMutation } from '../hooks/use-todos';
const buildSchema = stryMutAct_9fa48("350") ? () => undefined : (stryCov_9fa48("350"), (() => {
  const buildSchema = (requiredMessage: string, maxMessage: string) => z.object(stryMutAct_9fa48("351") ? {} : (stryCov_9fa48("351"), {
    description: stryMutAct_9fa48("354") ? z.string().min(1, requiredMessage).max(500, maxMessage) : stryMutAct_9fa48("353") ? z.string().trim().max(1, requiredMessage).max(500, maxMessage) : stryMutAct_9fa48("352") ? z.string().trim().min(1, requiredMessage).min(500, maxMessage) : (stryCov_9fa48("352", "353", "354"), z.string().trim().min(1, requiredMessage).max(500, maxMessage))
  }));
  return buildSchema;
})());
type TodoFormValues = z.infer<ReturnType<typeof buildSchema>>;
export function TodoForm() {
  if (stryMutAct_9fa48("355")) {
    {}
  } else {
    stryCov_9fa48("355");
    const {
      t
    } = useTranslation();
    const createMutation = useTodosCreateMutation();
    const schema = buildSchema(t(stryMutAct_9fa48("356") ? "" : (stryCov_9fa48("356"), 'todos.validation.required')), t(stryMutAct_9fa48("357") ? "" : (stryCov_9fa48("357"), 'todos.validation.max')));
    const {
      register,
      handleSubmit,
      reset,
      formState: {
        errors
      }
    } = useForm<TodoFormValues>(stryMutAct_9fa48("358") ? {} : (stryCov_9fa48("358"), {
      resolver: zodResolver(schema),
      defaultValues: stryMutAct_9fa48("359") ? {} : (stryCov_9fa48("359"), {
        description: stryMutAct_9fa48("360") ? "Stryker was here!" : (stryCov_9fa48("360"), '')
      })
    }));
    const onSubmit = async (values: TodoFormValues) => {
      if (stryMutAct_9fa48("361")) {
        {}
      } else {
        stryCov_9fa48("361");
        createMutation.reset();
        try {
          if (stryMutAct_9fa48("362")) {
            {}
          } else {
            stryCov_9fa48("362");
            await createMutation.mutateAsync(stryMutAct_9fa48("363") ? {} : (stryCov_9fa48("363"), {
              description: stryMutAct_9fa48("364") ? values.description : (stryCov_9fa48("364"), values.description.trim())
            }));
            reset();
          }
        } catch {
          // Errors are surfaced via createMutation.isError
        }
      }
    };
    return <Card>
      <CardHeader>
        <CardTitle>{t(stryMutAct_9fa48("365") ? "" : (stryCov_9fa48("365"), 'todos.newTitle'))}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label htmlFor="todo-description" className="block text-sm font-medium mb-2">
              {t(stryMutAct_9fa48("366") ? "" : (stryCov_9fa48("366"), 'todos.descriptionLabel'))}
            </label>
            <Input id="todo-description" maxLength={500} placeholder={t(stryMutAct_9fa48("367") ? "" : (stryCov_9fa48("367"), 'todos.descriptionPlaceholder'))} aria-invalid={Boolean(errors.description)} aria-describedby={errors.description ? stryMutAct_9fa48("368") ? "" : (stryCov_9fa48("368"), 'todo-description-error') : undefined} disabled={createMutation.isPending} {...register(stryMutAct_9fa48("369") ? "" : (stryCov_9fa48("369"), 'description'))} />
            {errors.description ? <p id="todo-description-error" role="alert" className="mt-2 text-sm text-destructive">
                {errors.description.message}
              </p> : null}
          </div>

          {createMutation.isError ? <div role="alert" className="rounded-md border border-destructive bg-destructive/10 p-3 text-sm text-destructive">
              {t(stryMutAct_9fa48("370") ? "" : (stryCov_9fa48("370"), 'todos.createError'))}
            </div> : null}

          <Button type="submit" disabled={createMutation.isPending}>
            {createMutation.isPending ? t(stryMutAct_9fa48("371") ? "" : (stryCov_9fa48("371"), 'todos.creating')) : t(stryMutAct_9fa48("372") ? "" : (stryCov_9fa48("372"), 'todos.create'))}
          </Button>
        </form>
      </CardContent>
    </Card>;
  }
}
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/Card'
import { Input } from '@/shared/components/Input'
import { Button } from '@/shared/components/Button'
import { useTodosCreateMutation } from '../hooks/use-todos'

const buildSchema = (requiredMessage: string, maxMessage: string) =>
  z.object({
    description: z.string().trim().min(1, requiredMessage).max(500, maxMessage),
  })

type TodoFormValues = z.infer<ReturnType<typeof buildSchema>>

export function TodoForm() {
  const { t } = useTranslation()
  const createMutation = useTodosCreateMutation()
  const schema = buildSchema(t('todos.validation.required'), t('todos.validation.max'))
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TodoFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { description: '' },
  })

  const onSubmit = async (values: TodoFormValues) => {
    createMutation.reset()
    try {
      await createMutation.mutateAsync({
        description: values.description.trim(),
      })
      reset()
    } catch {
      // Errors are surfaced via createMutation.isError
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('todos.newTitle')}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label htmlFor="todo-description" className="block text-sm font-medium mb-2">
              {t('todos.descriptionLabel')}
            </label>
            <Input
              id="todo-description"
              maxLength={500}
              placeholder={t('todos.descriptionPlaceholder')}
              aria-invalid={Boolean(errors.description)}
              aria-describedby={errors.description ? 'todo-description-error' : undefined}
              disabled={createMutation.isPending}
              {...register('description')}
            />
            {errors.description ? (
              <p
                id="todo-description-error"
                role="alert"
                className="mt-2 text-sm text-destructive"
              >
                {errors.description.message}
              </p>
            ) : null}
          </div>

          {createMutation.isError ? (
            <div
              role="alert"
              className="rounded-md border border-destructive bg-destructive/10 p-3 text-sm text-destructive"
            >
              {t('todos.createError')}
            </div>
          ) : null}

          <Button type="submit" disabled={createMutation.isPending}>
            {createMutation.isPending ? t('todos.creating') : t('todos.create')}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

"use client";

import { Check, Trash } from "@phosphor-icons/react";
import { useActionState, useTransition } from "react";
import {
  createTodoAction,
  deleteTodoAction,
  toggleTodoAction,
} from "@/actions/todos";
import { Field, fieldInvalid } from "@/components/form-field";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Todo } from "@/db/schema";
import { formatDate, cn } from "@/lib/utils";

function TodoRow({ todo }: { todo: Todo }) {
  const [pending, start] = useTransition();

  return (
    <li className="flex items-start gap-3 border-b border-border py-3 last:border-b-0">
      <button
        type="button"
        role="checkbox"
        aria-checked={todo.done}
        aria-label={todo.done ? "Mark as not done" : "Mark as done"}
        disabled={pending}
        onClick={() => start(() => toggleTodoAction(todo.id))}
        className={cn(
          "inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        )}
      >
        <span
          className={cn(
            "inline-flex size-5 items-center justify-center rounded-sm border",
            todo.done
              ? "border-primary bg-primary text-primary-foreground"
              : "border-input bg-card",
          )}
        >
          {todo.done ? <Check className="size-3.5" weight="regular" /> : null}
        </span>
      </button>
      <div className="min-w-0 flex-1">
        <p
          className={cn(
            "text-sm font-medium",
            todo.done && "text-muted-foreground line-through",
          )}
        >
          {todo.title}
        </p>
        {todo.notes ? (
          <p className="mt-0.5 text-[13px] text-muted-foreground">{todo.notes}</p>
        ) : null}
      </div>
      <Button
        variant="ghost"
        size="icon"
        className="size-11 shrink-0"
        aria-label={`Delete ${todo.title}`}
        disabled={pending}
        onClick={() => {
          if (window.confirm(`Delete ${todo.title}?`)) {
            start(() => deleteTodoAction(todo.id));
          }
        }}
      >
        <Trash className="size-4" weight="regular" />
      </Button>
    </li>
  );
}

export function TodoPanel({
  dueDate,
  todos,
}: {
  dueDate: string;
  todos: Todo[];
}) {
  const [state, action, pending] = useActionState(
    createTodoAction.bind(null, dueDate),
    undefined,
  );
  const errors = state?.fieldErrors ?? {};
  const open = todos.filter((row) => !row.done);
  const done = todos.filter((row) => row.done);

  return (
    <section className="rounded-md border border-border bg-card p-4">
      <h2 className="text-lg font-semibold">{formatDate(dueDate)}</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        {open.length === 1 ? "1 open task" : `${open.length} open tasks`}
      </p>

      {todos.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">No tasks on this day.</p>
      ) : (
        <ul className="mt-2">
          {open.map((todo) => (
            <TodoRow key={todo.id} todo={todo} />
          ))}
          {done.map((todo) => (
            <TodoRow key={todo.id} todo={todo} />
          ))}
        </ul>
      )}

      <form action={action} className="mt-4 flex flex-col gap-3">
        {state?.error ? (
          <Alert variant="destructive">{state.error}</Alert>
        ) : null}
        <Field id="title" label="New task" error={errors.title?.[0]}>
          <Input
            id="title"
            name="title"
            required
            maxLength={120}
            {...fieldInvalid("title", errors.title?.[0])}
          />
        </Field>
        <Field id="notes" label="Note" hint="Optional" error={errors.notes?.[0]}>
          <Input
            id="notes"
            name="notes"
            maxLength={280}
            {...fieldInvalid("notes", errors.notes?.[0])}
          />
        </Field>
        <Button type="submit" disabled={pending}>
          {pending ? "Saving" : "Add task"}
        </Button>
      </form>
    </section>
  );
}

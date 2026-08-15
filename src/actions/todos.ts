"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { todos } from "@/db/schema";
import { monthFromDay } from "@/lib/calendar";
import { getOwnedTodo } from "@/lib/queries";
import { requireFarmer } from "@/lib/session";
import {
  flattenError,
  todoSchema,
  type ActionState,
} from "@/lib/validations";

function calendarHref(dueDate: string) {
  return `/calendar?month=${monthFromDay(dueDate)}&day=${dueDate}`;
}

function refreshCalendar(dueDate: string) {
  revalidatePath("/calendar");
  revalidatePath(calendarHref(dueDate));
}

export async function createTodoAction(
  dueDate: string,
  _prev: ActionState | undefined,
  formData: FormData,
): Promise<ActionState | undefined> {
  const session = await requireFarmer();
  const notes = String(formData.get("notes") ?? "").trim();
  const parsed = todoSchema.safeParse({
    title: formData.get("title"),
    notes: notes.length > 0 ? notes : undefined,
    dueDate,
  });

  if (!parsed.success) {
    return flattenError(parsed.error);
  }

  await db.insert(todos).values({
    userId: session.user.id,
    title: parsed.data.title,
    notes: parsed.data.notes ?? null,
    dueDate: parsed.data.dueDate,
    done: false,
  });

  refreshCalendar(parsed.data.dueDate);
  redirect(calendarHref(parsed.data.dueDate));
}

export async function toggleTodoAction(todoId: string): Promise<void> {
  const session = await requireFarmer();
  const existing = await getOwnedTodo(todoId, session.user.id);
  if (!existing) {
    return;
  }

  await db
    .update(todos)
    .set({ done: !existing.done })
    .where(and(eq(todos.id, todoId), eq(todos.userId, session.user.id)));

  refreshCalendar(existing.dueDate);
}

export async function deleteTodoAction(todoId: string): Promise<void> {
  const session = await requireFarmer();
  const existing = await getOwnedTodo(todoId, session.user.id);
  if (!existing) {
    return;
  }

  await db
    .delete(todos)
    .where(and(eq(todos.id, todoId), eq(todos.userId, session.user.id)));

  refreshCalendar(existing.dueDate);
}

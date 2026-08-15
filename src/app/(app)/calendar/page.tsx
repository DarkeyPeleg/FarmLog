import type { Metadata } from "next";
import { MonthCalendar } from "@/components/month-calendar";
import { TodoPanel } from "@/components/todo-panel";
import { monthGrid, resolveCalendarParams } from "@/lib/calendar";
import { getCalendarTodos } from "@/lib/queries";
import { requireFarmer } from "@/lib/session";

export const metadata: Metadata = { title: "Calendar" };

export default async function CalendarPage({
  searchParams,
}: {
  searchParams: Promise<{ month?: string; day?: string }>;
}) {
  const session = await requireFarmer();
  const raw = await searchParams;
  const { month, day } = resolveCalendarParams(raw);
  const cells = monthGrid(month);
  const todos = await getCalendarTodos(
    session.user.id,
    cells[0].iso,
    cells[cells.length - 1].iso,
  );

  const counts: Record<string, number> = {};
  for (const todo of todos) {
    counts[todo.dueDate] = (counts[todo.dueDate] ?? 0) + 1;
  }

  const dayTodos = todos.filter((todo) => todo.dueDate === day);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-[22px] font-semibold md:text-2xl">Calendar</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Tap a day, then add the work you need to do.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(20rem,1fr)]">
        <MonthCalendar month={month} selectedDay={day} counts={counts} />
        <TodoPanel dueDate={day} todos={dayTodos} />
      </div>
    </div>
  );
}

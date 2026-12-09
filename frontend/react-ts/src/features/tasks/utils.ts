import type { Task } from "@/features/tasks/schema";
import { formatDate } from "@/lib/date";

export function isOverdue(task: Task): boolean {
    if (task.dueDate === null || task.completed) return false;
    return task.dueDate < formatDate(new Date());
}

export function isDueToday(task: Task): boolean {
    if (task.dueDate === null || task.completed) return false;
    return task.dueDate === formatDate(new Date());
}
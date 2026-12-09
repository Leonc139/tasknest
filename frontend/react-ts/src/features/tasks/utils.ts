import type { Task } from "@/features/tasks/schema";
import type { SortOption } from "@/features/tasks/store";
import { formatDate } from "@/lib/date";

export function isOverdue(task: Task): boolean {
    if (task.dueDate === null || task.completed) return false;
    return task.dueDate < formatDate(new Date());
}

export function isDueToday(task: Task): boolean {
    if (task.dueDate === null || task.completed) return false;
    return task.dueDate === formatDate(new Date());
}

export function sortTasks(tasks: Task[], sort: SortOption): Task[] {
    const copy = [...tasks];

    switch (sort) {
        case "newest":
            return copy.sort((a, b) => b.id - a.id)
        case "dueDate":
            return copy.sort((a, b) => {
                if (a.dueDate === null && b.dueDate === null) return 0;
                if (a.dueDate === null) return 1;
                if (b.dueDate === null) return -1;
                return a.dueDate.localeCompare(b.dueDate)
            })
        case "priority": {
            const rank = { high: 0, medium: 1, low: 2 };
            return copy.sort((a, b) => rank[a.priority] - rank[b.priority]);
        }
    }
}
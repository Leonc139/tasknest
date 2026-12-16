import type { Task } from "@/features/tasks/schema";
import type { SortOption } from "@/features/tasks/store";
import { formatDate, parseDate } from "@/lib/date";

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

// teks tenggat di kartu: `full` untuk layar lebar, `short` untuk HP
export function dueLabel(task: Task, today = new Date()): { full: string, short: string } | null {
    const due = task.dueDate ? parseDate(task.dueDate) : undefined;
    if (!due) return null;

    const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const days = Math.round((due.getTime() - start.getTime()) / 86_400_000);
    const date = due.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        ...(due.getFullYear() !== start.getFullYear() && { year: "numeric" }),
    });

    // tugas selesai cukup tanggalnya saja
    if (task.completed) return { full: date, short: date };
    if (days < 0) return { full: `Terlambat ${-days} hari`, short: `Telat ${-days} hari` };

    const near = ["Hari ini", "Besok"][days];
    return near ? { full: `${near} · ${date}`, short: near } : { full: date, short: date };
}

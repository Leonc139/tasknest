import type { Task } from "@/features/tasks/schema";

export const priorityStyles: Record<Task["priority"], string> = {
    low: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
    high: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

export const priorityLabels: Record<Task["priority"], string> = {
    low: "Rendah",
    medium: "Sedang",
    high: "Tinggi",
}
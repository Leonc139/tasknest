import type { Task } from "@/features/tasks/schema";

export const priorityStyles: Record<Task["priority"], string> = {
    low: "bg-green-100 text-green-800",
    medium: "bg-yellow-100 text-yellow-800",
    high: "bg-red-100 text-red-800",
};

export const priorityLabels: Record<Task["priority"], string> = {
    low: "Rendah",
    medium: "Sedang",
    high: "Tinggi",
}
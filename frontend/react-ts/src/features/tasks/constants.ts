import type { Task } from "@/features/tasks/schema";

export const priorityStyles: Record<Task["priority"], string> = {
    low: "bg-blue-100 text-blue-800",
    medium: "bg-red-100 text-red-800",
    high: "bg-green-100 text-green-800",
};
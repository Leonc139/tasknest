import type { Task } from "@/features/tasks/schema";

export const priorityStyles: Record<Task["priority"], string> = {
    low: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
    high: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

// teks dan bendera prioritas di kartu tugas
export const priorityTexts: Record<Task["priority"], string> = {
    low: "text-green-700 dark:text-green-400",
    medium: "text-amber-700 dark:text-amber-400",
    high: "text-red-700 dark:text-red-400",
};

// titik/garis warna prioritas (dipakai di form dan halaman detail)
export const priorityDots: Record<Task["priority"], string> = {
    low: "bg-green-500 dark:bg-green-400",
    medium: "bg-amber-500 dark:bg-amber-400",
    high: "bg-red-500 dark:bg-red-400",
};

// gaya pilihan prioritas yang sedang terpilih di form (radio)
export const priorityChoiceStyles: Record<Task["priority"], string> = {
    low: "peer-checked:border-green-500 peer-checked:bg-green-50 dark:peer-checked:border-green-400 dark:peer-checked:bg-green-950",
    medium: "peer-checked:border-amber-500 peer-checked:bg-amber-50 dark:peer-checked:border-amber-400 dark:peer-checked:bg-amber-950",
    high: "peer-checked:border-red-500 peer-checked:bg-red-50 dark:peer-checked:border-red-400 dark:peer-checked:bg-red-950",
};

export const priorityLabels: Record<Task["priority"], string> = {
    low: "Rendah",
    medium: "Sedang",
    high: "Tinggi",
}
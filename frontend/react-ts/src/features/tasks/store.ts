import type { Task } from "@/features/tasks/schema"
import { create } from "zustand"

export type PriorityFilter = Task["priority"] | "all"

type TaskFilterState = {
    priority: PriorityFilter,
    setPriority: (priority: PriorityFilter) => void,
}

export const useTaskFilterStore = create<TaskFilterState>()((set) => ({
    priority: "all",
    setPriority: (priority) => set({ priority }),
}))
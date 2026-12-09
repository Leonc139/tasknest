import type { Task } from "@/features/tasks/schema"
import { create } from "zustand"

export type PriorityFilter = Task["priority"] | "all"

export type SortOption = "newest" | "dueDate" | "priority"

type TaskFilterState = {
    priority: PriorityFilter,
    setPriority: (priority: PriorityFilter) => void,
    sort: SortOption,
    setSort: (sort: SortOption) => void,
    search: string,
    setSearch: (search: string) => void,
}

export const useTaskFilterStore = create<TaskFilterState>()((set) => ({
    priority: "all",
    setPriority: (priority) => set({ priority }),
    sort: "newest",
    setSort: (sort) => set({ sort }),
    search: "",
    setSearch: (search) => set({ search })
}))
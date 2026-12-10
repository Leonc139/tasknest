import type { Task } from "@/features/tasks/schema"
import { create } from "zustand"

export type PriorityFilter = Task["priority"] | "all"

export type SortOption = "newest" | "dueDate" | "priority"

export type StatusFilter = "all" | "active" | "done"

export type CategoryFilter = number | "all" | "none";

const initialFilters = {
    status: "all" as StatusFilter,
    priority: "all" as PriorityFilter,
    sort: "newest" as SortOption,
    search: "",
    category: "all" as CategoryFilter
}

type TaskFilterState = {
    priority: PriorityFilter,
    setPriority: (priority: PriorityFilter) => void,
    sort: SortOption,
    setSort: (sort: SortOption) => void,
    search: string,
    setSearch: (search: string) => void,
    status: StatusFilter,
    setStatus: (status: StatusFilter) => void,
    category: CategoryFilter,
    setCategory: (category: CategoryFilter) => void,
    resetFilters: () => void,
}

export const useTaskFilterStore = create<TaskFilterState>()((set) => ({
    priority: "all",
    setPriority: (priority) => set({ priority }),
    sort: "newest",
    setSort: (sort) => set({ sort }),
    search: "",
    setSearch: (search) => set({ search }),
    status: "all",
    setStatus: (status) => set({ status }),
    category: "all",
    setCategory: (category) => set({ category }),
    resetFilters: () => set(initialFilters),
}))
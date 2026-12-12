import clsx from "clsx";
import { RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import { useState } from "react";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import { priorityLabels } from "@/features/tasks/constants";
import { taskSchema } from "@/features/tasks/schema";
import {
    useTaskFilterStore,
    type PriorityFilter,
    type SortOption,
    type StatusFilter,
} from "@/features/tasks/store";
import { useCategories } from "@/features/categories/hooks/useCategories";
import { Link } from "react-router";
import CategoryFilterCombobox from "@/features/categories/components/CategoryFilterCombobox";

const priorityOptions = taskSchema.shape.priority.options;

const statusOptions: { value: StatusFilter; label: string }[] = [
    { value: "all", label: "Semua" },
    { value: "active", label: "Belum selesai" },
    { value: "done", label: "Selesai" },
];

type TaskFilterProps = {
    shown: number;
    total: number;
}

export default function TaskFilter({ shown, total }: TaskFilterProps) {
    const status = useTaskFilterStore((state) => state.status);
    const setStatus = useTaskFilterStore((state) => state.setStatus);
    const priority = useTaskFilterStore((state) => state.priority);
    const setPriority = useTaskFilterStore((state) => state.setPriority);
    const search = useTaskFilterStore((state) => state.search);
    const setSearch = useTaskFilterStore((state) => state.setSearch);
    const sort = useTaskFilterStore((state) => state.sort);
    const setSort = useTaskFilterStore((state) => state.setSort);
    const category = useTaskFilterStore((state) => state.category);
    const setCategory = useTaskFilterStore((state) => state.setCategory);
    const resetFilters = useTaskFilterStore((state) => state.resetFilters);

    const { data: categories = [] } = useCategories();

    // filter lanjutan (kategori, prioritas, urutan) dilipat supaya layar tidak penuh
    const [showAdvanced, setShowAdvanced] = useState(false);
    const advancedCount = [category !== "all", priority !== "all", sort !== "newest"].filter(Boolean).length;

    const isFiltering =
        status !== "all" || priority !== "all" || sort !== "newest" || search !== "" || category !== "all";

    return (
        <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <div className="flex gap-2">
                <div className="relative flex-1">
                    <Search
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-gray-400 dark:text-gray-500"
                    />
                    <Input
                        type="text"
                        aria-label="Cari tugas"
                        placeholder="Cari tugas..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="pr-9 pl-9"
                    />
                    {search && (
                        <button
                            type="button"
                            aria-label="Hapus pencarian"
                            onClick={() => setSearch("")}
                            className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer rounded-md p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:text-gray-500 dark:hover:bg-gray-800 dark:hover:text-gray-300"
                        >
                            <X aria-hidden="true" className="size-4" />
                        </button>
                    )}
                </div>

                <button
                    type="button"
                    aria-expanded={showAdvanced}
                    aria-controls="filter-lanjutan"
                    aria-label="Filter lanjutan"
                    onClick={() => setShowAdvanced((open) => !open)}
                    className={clsx(
                        "flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border px-3 text-sm",
                        showAdvanced || advancedCount > 0
                            ? "border-blue-400 text-blue-600 dark:border-blue-500 dark:text-blue-300"
                            : "border-gray-300 text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800",
                    )}
                >
                    <SlidersHorizontal aria-hidden="true" className="size-4" />
                    <span className="hidden sm:inline">Filter</span>
                    {advancedCount > 0 && (
                        <span className="rounded-full bg-blue-600 px-1.5 text-xs text-white">{advancedCount}</span>
                    )}
                </button>
            </div>

            <div className="grid grid-cols-3 gap-1 rounded-lg bg-gray-100 p-1 dark:bg-gray-800">
                {statusOptions.map((option) => {
                    const active = option.value === status;

                    return (
                        <button
                            key={option.value}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setStatus(option.value)}
                            className={clsx(
                                "cursor-pointer rounded-md px-2 py-1.5 text-xs font-medium transition sm:px-3 sm:text-sm",
                                active
                                    ? "bg-white text-blue-600 shadow-sm dark:bg-gray-700 dark:text-blue-300"
                                    : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200",
                            )}
                        >
                            {option.label}
                        </button>
                    );
                })}
            </div>

            {showAdvanced && (
                <div id="filter-lanjutan" className="grid gap-2 sm:grid-flow-col sm:auto-cols-fr">
                    {categories.length > 0 && (
                        <CategoryFilterCombobox value={category} onChange={setCategory} />
                    )}

                    <Select
                        aria-label="Filter prioritas"
                        value={priority}
                        onChange={(e) => setPriority(e.target.value as PriorityFilter)}
                    >
                        <option value="all">Semua prioritas</option>
                        {priorityOptions.map((option) => (
                            <option key={option} value={option}>
                                {priorityLabels[option]}
                            </option>
                        ))}
                    </Select>

                    <Select
                        aria-label="Urutkan tugas"
                        value={sort}
                        onChange={(e) => setSort(e.target.value as SortOption)}
                    >
                        <option value="newest">Terbaru</option>
                        <option value="dueDate">Tenggat terdekat</option>
                        <option value="priority">Prioritas tertinggi</option>
                    </Select>
                </div>
            )}

            <div className="flex items-center justify-between gap-3 text-sm text-gray-500 dark:text-gray-400">
                <p>
                    <span className="hidden sm:inline">Menampilkan </span>
                    {shown} dari {total} tugas
                </p>
                <div className="flex items-center gap-3 whitespace-nowrap">
                    {isFiltering && (
                        <button
                            type="button"
                            aria-label="Reset filter"
                            onClick={resetFilters}
                            className="flex cursor-pointer items-center gap-1 hover:text-blue-600 dark:hover:text-blue-400"
                        >
                            <RotateCcw aria-hidden="true" className="size-4" />
                            <span className="hidden sm:inline">Reset</span>
                        </button>
                    )}
                    <Link to="/categories" className="hover:text-blue-600 dark:hover:text-blue-400">
                        Kelola kategori
                    </Link>
                </div>
            </div>
        </div >
    );
}
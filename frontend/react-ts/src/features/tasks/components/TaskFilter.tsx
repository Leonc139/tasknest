import clsx from "clsx";
import { RotateCcw, Search, X } from "lucide-react";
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

    const isFiltering =
        status !== "all" || priority !== "all" || sort !== "newest" || search !== "" || category !== "all";

    return (
        <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <div className="relative">
                <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-gray-400"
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
                        className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer rounded-md p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                    >
                        <X aria-hidden="true" className="size-4" />
                    </button>
                )}
            </div>

            <div className="grid grid-cols-3 gap-1 rounded-lg bg-gray-100 p-1">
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
                                    ? "bg-white text-blue-600 shadow-sm"
                                    : "text-gray-500 hover:text-gray-700",
                            )}
                        >
                            {option.label}
                        </button>
                    );
                })}
            </div>

            <div className="grid gap-2 sm:grid-flow-col sm:auto-cols-fr">
                {categories.length > 0 && (
                    <div>
                        <Select
                            aria-label="Filter kategori"
                            value={String(category)}
                            onChange={(e) => {
                                const value = e.target.value;
                                setCategory(value === "all" || value === "none" ? value : Number(value));
                            }}
                        >
                            <option value="all">Semua kategori</option>
                            <option value="none">Tanpa kategori</option>
                            {categories.map((item) => (
                                <option key={item.id} value={item.id}>{item.name}</option>
                            ))}
                        </Select>
                    </div>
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

            <div className="flex items-center justify-between gap-3 text-sm text-gray-500">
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
                            className="flex cursor-pointer items-center gap-1 hover:text-blue-600"
                        >
                            <RotateCcw aria-hidden="true" className="size-4" />
                            <span className="hidden sm:inline">Reset</span>
                        </button>
                    )}
                    <Link to="/categories" className="hover:text-blue-600">
                        Kelola kategori
                    </Link>
                </div>
            </div>
        </div >
    );
}
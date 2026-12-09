import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import { priorityLabels } from "@/features/tasks/constants";
import { taskSchema } from "@/features/tasks/schema";
import {
    useTaskFilterStore,
    type PriorityFilter,
    type SortOption,
} from "@/features/tasks/store";
import { Search, X } from "lucide-react";

const filterOptions: PriorityFilter[] = [
    "all",
    ...taskSchema.shape.priority.options,
];

export default function TaskFilter() {
    const priority = useTaskFilterStore((state) => state.priority);
    const setPriority = useTaskFilterStore((state) => state.setPriority);
    const search = useTaskFilterStore((state) => state.search);
    const setSearch = useTaskFilterStore((state) => state.setSearch);
    const sort = useTaskFilterStore((state) => state.sort);
    const setSort = useTaskFilterStore((state) => state.setSort);

    return (
        <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex flex-col gap-2 sm:flex-row">
                <div className="relative flex-1">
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

                <div className="sm:w-56">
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
            </div>

            <div className="flex flex-wrap gap-2">
                {filterOptions.map((option) => {
                    const condition = option === priority;

                    return (
                        <Button
                            key={option}
                            aria-pressed={condition}
                            variant={condition ? "primary" : "secondary"}
                            onClick={() => setPriority(option)}
                        >
                            {option === "all" ? "Semua" : priorityLabels[option]}
                        </Button>
                    );
                })}
            </div>
        </div>
    );
}
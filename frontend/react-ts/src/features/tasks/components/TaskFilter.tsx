import Button from "@/components/ui/Button";
import { priorityLabels } from "@/features/tasks/constants";
import { taskSchema } from "@/features/tasks/schema";
import {
    useTaskFilterStore,
    type PriorityFilter,
} from "@/features/tasks/store";

const filterOptions: PriorityFilter[] = [
    "all",
    ...taskSchema.shape.priority.options,
];

export default function TaskFilter() {
    const priority = useTaskFilterStore((state) => state.priority);
    const setPriority = useTaskFilterStore((state) => state.setPriority);

    return (
        <div className="flex gap-2">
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
    );
}

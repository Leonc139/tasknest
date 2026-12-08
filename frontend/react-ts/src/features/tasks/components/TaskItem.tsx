import Badge from "@/components/ui/Badge";
import { useToggleTask } from "@/features/tasks/hooks/useToggleTask";
import type { Task } from "@/features/tasks/schema";
import clsx from "clsx";
import { Trash2 } from "lucide-react";
import { Link } from "react-router";

type TaskItemProps = {
    task: Task,
    onDelete: (id: number) => void
}

const TaskItem = ({ task, onDelete }: TaskItemProps) => {
    const { mutate, error: toggleError } = useToggleTask();

    const errorMessage = toggleError?.message;

    return (
        <div>
            <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm transition hover:border-blue-300">
                <input
                    type="checkbox"
                    aria-label={`Tandai ${task.title}`}
                    checked={task.completed}
                    onChange={() => mutate({ id: task.id, completed: !task.completed })}
                    className="size-5 cursor-pointer accent-blue-600"
                />
                <Link
                    to={`/tasks/${task.id}`}
                    className={clsx("min-w-0 flex-1 wrap-anywhere", task.completed && 'line-through text-gray-400')}
                >
                    {task.title}
                </Link>
                <Badge priority={task.priority} />

                <button
                    type="button"
                    onClick={() => onDelete(task.id)}
                    aria-label={`Hapus ${task.title}`}
                    className="cursor-pointer rounded-md p-2 text-gray-400 hover:bg-red-50 hover:text-red-600"
                >
                    <Trash2 aria-hidden="true" className="size-4" />
                </button>
            </div>
            {errorMessage && <p role="alert" className="mt-1 text-sm text-red-600">{errorMessage}</p>}
        </div>
    )
}

export default TaskItem
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { useToggleTask } from "@/features/tasks/hooks/useToggleTask";
import type { Task } from "@/features/tasks/schema";
import clsx from "clsx";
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
            <div className="flex items-center gap-3 rounded-md border border-gray-200 bg-white px-3 py-2">
                <input
                    type="checkbox"
                    aria-label={`Tandai ${task.title}`}
                    checked={task.completed}
                    onChange={() => mutate({ id: task.id, completed: !task.completed })} />
                <Link
                    to={`/tasks/${task.id}`}
                    className={clsx("flex-1", task.completed && 'line-through text-gray-400')}
                >
                    {task.title}
                </Link>
                <Badge priority={task.priority} />

                <Button
                    variant="danger"
                    onClick={() => onDelete(task.id)}
                >
                    {"Hapus"}
                </Button>
            </div>
            {errorMessage && <p role="alert" className="mt-1 text-sm text-red-600">{errorMessage}</p>}
        </div>
    )
}

export default TaskItem
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { useDeleteTask } from "@/features/tasks/hooks/useDeleteTask";
import { useToggleTask } from "@/features/tasks/hooks/useToggleTask";
import type { Task } from "@/features/tasks/schema";
import clsx from "clsx";
import { Link } from "react-router";

type TaskItemProps = { task: Task }

const TaskItem = ({ task }: TaskItemProps) => {
    const { mutate, error: toggleError } = useToggleTask();
    const { mutate: deleteMutate, isPending, error: deleteError } = useDeleteTask();

    const errorMessage = toggleError?.message ?? deleteError?.message;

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
                    disabled={isPending}
                    onClick={() => deleteMutate(task.id)}
                >
                    {isPending ? "Menghapus..." : "Hapus"}
                </Button>
            </div>
            {errorMessage && <p role="alert" className="mt-1 text-sm text-red-600">{errorMessage}</p>}
        </div>
    )
}

export default TaskItem
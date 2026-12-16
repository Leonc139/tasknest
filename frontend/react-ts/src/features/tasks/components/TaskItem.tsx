import Badge from "@/components/ui/Badge";
import CategoryBadge from "@/features/categories/components/CategoryBadge";
import { priorityBorders, priorityLabels } from "@/features/tasks/constants";
import { useToggleTask } from "@/features/tasks/hooks/useToggleTask";
import type { Task } from "@/features/tasks/schema";
import { isOverdue } from "@/features/tasks/utils";
import { displayDate } from "@/lib/date";
import clsx from "clsx";
import { ListChecks, Trash2 } from "lucide-react";
import { Link } from "react-router";

type TaskItemProps = {
    task: Task,
    onDelete: (id: number) => void
}

const TaskItem = ({ task, onDelete }: TaskItemProps) => {
    const { mutate, error: toggleError } = useToggleTask();

    const errorMessage = toggleError?.message;

    const overdue = isOverdue(task)

    return (
        <div>
            <div
                className={clsx(
                    "flex items-center gap-3 rounded-xl border border-l-4 border-gray-200 bg-white px-4 py-3 shadow-sm transition hover:shadow-md dark:border-gray-800 dark:bg-gray-900",
                    priorityBorders[task.priority],
                )}
            >
                <input
                    type="checkbox"
                    aria-label={`Tandai ${task.title}`}
                    checked={task.completed}
                    onChange={() => mutate({ id: task.id, completed: !task.completed })}
                    className="size-5 cursor-pointer accent-blue-600"
                />
                <Link
                    to={`/tasks/${task.id}`}
                    className="flex min-w-0 flex-1 items-center justify-between gap-3"
                >
                    <div className="min-w-0">
                        <span
                            className={clsx("wrap-anywhere", task.completed && "line-through text-gray-400 dark:text-gray-500")}
                        >
                            {task.title}
                        </span>

                        <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                            {task.dueDate && (
                                <p className={clsx("text-xs whitespace-nowrap sm:text-sm", overdue ? "text-red-600 dark:text-red-400" : "text-gray-500 dark:text-gray-400")}>
                                    {overdue && "Terlambat · "}
                                    {displayDate(task.dueDate)}
                                </p>
                            )}

                            {/* di HP, prioritas ditunjukkan garis warna di kiri kartu; teks ini untuk pembaca layar */}
                            <span className="sr-only sm:hidden">Prioritas {priorityLabels[task.priority].toLowerCase()}</span>

                            <CategoryBadge categoryId={task.categoryId} />

                            {(task.subtaskCount ?? 0) > 0 && (
                                <span className="inline-flex items-center gap-1 text-xs whitespace-nowrap text-gray-500 sm:text-sm dark:text-gray-400">
                                    <ListChecks aria-hidden="true" className="size-3.5" />
                                    {task.subtaskDone}/{task.subtaskCount}
                                    <span className="sr-only">langkah selesai</span>
                                </span>
                            )}
                        </div>
                    </div>

                    <span className="hidden shrink-0 sm:block">
                        <Badge priority={task.priority} />
                    </span>
                </Link>

                <button
                    type="button"
                    onClick={() => onDelete(task.id)}
                    aria-label={`Hapus ${task.title}`}
                    className="cursor-pointer rounded-md p-2 text-gray-400 hover:bg-red-50 hover:text-red-600 dark:text-gray-500 dark:hover:bg-red-950 dark:hover:text-red-400"
                >
                    <Trash2 aria-hidden="true" className="size-4" />
                </button>
            </div>
            {errorMessage && <p role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">{errorMessage}</p>}
        </div>
    )
}

export default TaskItem
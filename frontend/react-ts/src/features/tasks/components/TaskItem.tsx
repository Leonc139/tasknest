import ProgressRing from "@/components/ui/ProgressRing";
import { useCategories } from "@/features/categories/hooks/useCategories";
import { priorityLabels, priorityTexts } from "@/features/tasks/constants";
import { useToggleTask } from "@/features/tasks/hooks/useToggleTask";
import type { Task } from "@/features/tasks/schema";
import { dueLabel, isOverdue } from "@/features/tasks/utils";
import clsx from "clsx";
import { CalendarDays, Check, Flag, Tag, Trash2 } from "lucide-react";
import { Link } from "react-router";

type TaskItemProps = {
    task: Task,
    onDelete: (id: number) => void
}

const metaClasses = "inline-flex items-center gap-1.5 whitespace-nowrap";

const TaskItem = ({ task, onDelete }: TaskItemProps) => {
    const { mutate, error: toggleError } = useToggleTask();
    const { data: categories = [] } = useCategories();

    const errorMessage = toggleError?.message;

    const overdue = isOverdue(task)
    const due = dueLabel(task)
    const category = categories.find((item) => item.id === task.categoryId);

    return (
        <div>
            <div
                className={clsx(
                    "flex items-center gap-2.5 rounded-2xl border border-transparent bg-white px-3 py-3 shadow-sm transition hover:shadow-md sm:gap-3.5 sm:px-4 sm:py-3.5 dark:border-gray-800 dark:bg-gray-900",
                    task.completed && "opacity-60",
                )}
            >
                <span className="relative inline-flex size-6 shrink-0">
                    <input
                        type="checkbox"
                        aria-label={`Tandai ${task.title}`}
                        checked={task.completed}
                        onChange={() => mutate({ id: task.id, completed: !task.completed })}
                        className={clsx(
                            "peer size-6 cursor-pointer appearance-none rounded-full border-2 focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:outline-none",
                            task.completed ? "border-gray-400 bg-gray-400 dark:border-gray-600 dark:bg-gray-600" : "border-gray-300 hover:border-blue-600 dark:border-gray-600 dark:hover:border-blue-400",
                        )}
                    />
                    <Check aria-hidden="true" strokeWidth={3.5} className="pointer-events-none absolute inset-0 m-auto hidden size-3.5 text-white peer-checked:block" />
                </span>

                <Link
                    to={`/tasks/${task.id}`}
                    className="flex min-w-0 flex-1 items-center justify-between gap-2.5"
                >
                    <div className="min-w-0">
                        <span
                            className={clsx("font-semibold wrap-anywhere", task.completed && "line-through text-gray-500 dark:text-gray-400")}
                        >
                            {task.title}
                        </span>

                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 sm:text-sm dark:text-gray-400">
                            {/* di HP cukup benderanya; teksnya tetap dibaca pembaca layar */}
                            <span className={clsx(metaClasses, "font-semibold", !task.completed && priorityTexts[task.priority])}>
                                <Flag aria-hidden="true" className="size-3.5 fill-current" />
                                <span className="sr-only sm:not-sr-only">{priorityLabels[task.priority]}</span>
                            </span>

                            {category && (
                                <span className={metaClasses}>
                                    <Tag aria-hidden="true" className="size-3.5" />
                                    {category.name}
                                </span>
                            )}

                            {due && (
                                <span className={clsx(metaClasses, overdue && "font-semibold text-red-600 dark:text-red-400")}>
                                    <CalendarDays aria-hidden="true" className="size-3.5" />
                                    <span className="sm:hidden">{due.short}</span>
                                    <span className="hidden sm:inline">{due.full}</span>
                                </span>
                            )}
                        </div>
                    </div>

                    {(task.subtaskCount ?? 0) > 0 && (
                        <ProgressRing done={task.subtaskDone ?? 0} total={task.subtaskCount ?? 0} label="langkah selesai" />
                    )}
                </Link>

                <button
                    type="button"
                    onClick={() => onDelete(task.id)}
                    aria-label={`Hapus ${task.title}`}
                    className="cursor-pointer rounded-md p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600 sm:p-2 dark:text-gray-500 dark:hover:bg-red-950 dark:hover:text-red-400"
                >
                    <Trash2 aria-hidden="true" className="size-4" />
                </button>
            </div>
            {errorMessage && <p role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">{errorMessage}</p>}
        </div>
    )
}

export default TaskItem

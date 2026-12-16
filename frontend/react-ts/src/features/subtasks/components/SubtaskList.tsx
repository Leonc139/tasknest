import clsx from "clsx";
import { Trash2 } from "lucide-react";
import AddSubtaskForm from "@/features/subtasks/components/AddSubtaskForm";
import { useDeleteSubtask } from "@/features/subtasks/hooks/useDeleteSubtask";
import { useSubtasks } from "@/features/subtasks/hooks/useSubtasks";
import { useToggleSubtask } from "@/features/subtasks/hooks/useToggleSubtask";

function SubtaskList({ taskId }: { taskId: number }) {
    const { data, isPending, error } = useSubtasks(taskId);
    const { mutate: toggle, error: toggleError } = useToggleSubtask();
    const { mutate: remove, error: removeError } = useDeleteSubtask();

    const actionError = toggleError ?? removeError;
    const done = data?.filter((subtask) => subtask.completed).length ?? 0;

    return (
        <section className="border-t border-gray-100 p-4 sm:p-5 dark:border-gray-800">
            <h2 className="text-xs font-medium uppercase tracking-wide text-gray-400 dark:text-gray-500">
                Langkah {data && data.length > 0 && `(${done}/${data.length})`}
            </h2>

            {isPending ? (
                <p className="mt-2 text-sm text-gray-400 dark:text-gray-500">Memuat langkah...</p>
            ) : error ? (
                <p role="alert" className="mt-2 text-sm text-red-600 dark:text-red-400">{error.message}</p>
            ) : data.length === 0 ? (
                <p className="mt-2 text-sm text-gray-400 dark:text-gray-500">Belum ada langkah.</p>
            ) : (
                <ul className="mt-2">
                    {data.map((subtask) => (
                        <li key={subtask.id} className="flex items-center gap-2">
                            <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 py-2">
                                <input
                                    type="checkbox"
                                    checked={subtask.completed}
                                    onChange={() => toggle({ id: subtask.id, completed: !subtask.completed, taskId })}
                                    className="size-4 shrink-0 cursor-pointer accent-blue-600"
                                />
                                <span className={clsx("wrap-anywhere", subtask.completed ? "text-gray-400 line-through dark:text-gray-500" : "text-gray-700 dark:text-gray-200")}>
                                    {subtask.title}
                                </span>
                            </label>
                            <button
                                type="button"
                                onClick={() => remove({ id: subtask.id, taskId })}
                                aria-label={`Hapus langkah ${subtask.title}`}
                                className="shrink-0 cursor-pointer rounded-md p-2 text-gray-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950 dark:hover:text-red-400"
                            >
                                <Trash2 aria-hidden="true" className="size-4" />
                            </button>
                        </li>
                    ))}
                </ul>
            )}

            {actionError && <p role="alert" className="mt-2 text-sm text-red-600 dark:text-red-400">{actionError.message}</p>}

            <AddSubtaskForm taskId={taskId} />
        </section>
    );
}

export default SubtaskList;

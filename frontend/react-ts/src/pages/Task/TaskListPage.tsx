import { buttonClasses } from "@/components/ui/button/buttonClasses";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import LoadingState from "@/components/ui/LoadingState";
import { useToast } from "@/components/ui/toast/useToast";
import UndoBar from "@/components/ui/UndoBar";
import { useMe } from "@/features/auth/hooks/useMe";
import TaskFilter from "@/features/tasks/components/TaskFilter";
import TaskItem from "@/features/tasks/components/TaskItem"
import TaskSummary from "@/features/tasks/components/TaskSummary";
import { useDeleteCompletedTasks } from "@/features/tasks/hooks/useDeleteCompletedTasks";
import { useTasks } from "@/features/tasks/hooks/useTasks"
import { useUndoableDelete } from "@/features/tasks/hooks/useUndoableDelete";
import { useTaskFilterStore } from "@/features/tasks/store";
import { isDueToday, isOverdue, sortTasks } from "@/features/tasks/utils";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";

function TaskListPage() {
    const { data, isPending, error } = useTasks();
    const { data: user } = useMe();
    const { pendingTask, remove, undo } = useUndoableDelete();
    const { toast } = useToast();
    const { mutate: clearCompleted, isPending: isClearing } = useDeleteCompletedTasks();
    const [confirmClear, setConfirmClear] = useState(false);

    const priority = useTaskFilterStore((state) => state.priority);
    const search = useTaskFilterStore((state) => state.search);
    const sort = useTaskFilterStore((state) => state.sort);
    const status = useTaskFilterStore((state) => state.status);
    const category = useTaskFilterStore((state) => state.category);

    if (isPending) return <LoadingState />

    if (error && !data) return <ErrorState message={error.message} />

    const tasks = data.filter((task) => task.id !== pendingTask?.id);
    const doneCount = tasks.filter((task) => task.completed).length;
    const urgentCount = tasks.filter((task) => isDueToday(task) || isOverdue(task)).length;

    const greeting =
        urgentCount > 0
            ? `Ada ${urgentCount} tugas yang perlu kamu perhatikan hari ini.`
            : "Tidak ada tugas yang mendesak hari ini.";

    const keyword = search.trim().toLowerCase();

    const filteredTasks = sortTasks(
        tasks.filter(
            (task) =>
                (status === "all" ||
                    (status === "active" && !task.completed) ||
                    (status === "done" && task.completed)) &&
                (category === "all" ||
                    (category === "none" ? task.categoryId === null : task.categoryId === category)) &&
                (priority === "all" || task.priority === priority) &&
                task.title.toLowerCase().includes(keyword)
        ),
        sort
    )

    let emptyMessage: string | null = null;
    if (tasks.length === 0) emptyMessage = "Belum ada tugas. Tambahkan yang pertama di atas!";
    else if (filteredTasks.length === 0) emptyMessage = "Tidak ada hasil filter";

    return (
        <section className="flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-bold sm:text-3xl">
                        Halo{user ? `, ${user.username}` : ""} 👋
                    </h1>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{greeting}</p>
                </div>
                <Link
                    to="/tasks/new"
                    aria-label="Tambah tugas"
                    className={buttonClasses("primary", "flex shrink-0 items-center gap-2")}
                >
                    <Plus aria-hidden="true" className="size-4" />
                    <span>
                        Tambah<span className="hidden sm:inline"> tugas</span>
                    </span>
                </Link>
            </div>

            <TaskSummary tasks={tasks} />

            <TaskFilter shown={filteredTasks.length} total={tasks.length} />

            {doneCount > 0 && !pendingTask && (
                <button
                    type="button"
                    onClick={() => setConfirmClear(true)}
                    className="flex cursor-pointer items-center gap-1 self-end text-sm text-gray-500 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400"
                >
                    <Trash2 aria-hidden="true" className="size-4" />
                    Hapus yang selesai ({doneCount})
                </button>
            )}

            {emptyMessage ? (
                <EmptyState message={emptyMessage} />
            ) : (
                <ul className="space-y-2">
                    {filteredTasks.map((task) => (
                        <li key={task.id}>
                            <TaskItem task={task} onDelete={() => remove(task)} />
                        </li>
                    ))}
                </ul>
            )}

            {pendingTask && (
                <UndoBar message={`"${pendingTask.title}" dihapus`} onUndo={undo} />
            )}

            <ConfirmDialog
                open={confirmClear}
                title="Hapus semua tugas selesai?"
                description={`${doneCount} tugas selesai akan dihapus permanen, termasuk yang sedang tidak tampil karena filter.`}
                confirmLabel="Hapus semua"
                isPending={isClearing}
                onCancel={() => setConfirmClear(false)}
                onConfirm={() =>
                    clearCompleted(undefined, {
                        onSuccess: (count) => {
                            toast(`${count} tugas selesai dihapus`);
                            setConfirmClear(false);
                        },
                        onError: (error) => {
                            toast(error.message, "error");
                            setConfirmClear(false);
                        }
                    })
                }
            />
        </section>
    )
}

export default TaskListPage

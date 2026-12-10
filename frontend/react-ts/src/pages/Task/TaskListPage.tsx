import { buttonClasses } from "@/components/ui/button/buttonClasses";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import LoadingState from "@/components/ui/LoadingState";
import TaskFilter from "@/features/tasks/components/TaskFilter";
import TaskItem from "@/features/tasks/components/TaskItem"
import TaskSummary from "@/features/tasks/components/TaskSummary";
import { useDeleteTask } from "@/features/tasks/hooks/useDeleteTask";
import { useTasks } from "@/features/tasks/hooks/useTasks"
import type { Task } from "@/features/tasks/schema";
import { useTaskFilterStore } from "@/features/tasks/store";
import { sortTasks } from "@/features/tasks/utils";
import { Plus } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";

function TaskListPage() {
    const { data, isPending, error } = useTasks();
    const { mutate: deleteTask, isPending: deletePending, error: deleteError } = useDeleteTask();

    const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

    const priority = useTaskFilterStore((state) => state.priority);
    const search = useTaskFilterStore((state) => state.search);
    const sort = useTaskFilterStore((state) => state.sort);
    const status = useTaskFilterStore((state) => state.status);
    const category = useTaskFilterStore((state) => state.category);

    if (isPending) return <LoadingState />

    if (error && !data) return <ErrorState message={error.message} />

    const keyword = search.trim().toLowerCase();

    const filteredTasks = sortTasks(
        data.filter(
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
    if (data.length === 0) emptyMessage = "Belum ada tugas. Tambahkan yang pertama di atas!";
    else if (filteredTasks.length === 0) emptyMessage = "Tidak ada hasil filter";

    return (
        <section className="flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
                <h1 className="text-2xl font-bold text-blue-600 sm:text-3xl">Daftar Tugas</h1>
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

            <TaskSummary tasks={data} />

            <TaskFilter shown={filteredTasks.length} total={data.length} />

            {deleteError && <p role="alert" className="text-sm text-red-600">{deleteError.message}</p>}

            {emptyMessage ? (
                <EmptyState message={emptyMessage} />
            ) : (
                <ul className="space-y-2">
                    {filteredTasks.map((task) => (
                        <li key={task.id}>
                            <TaskItem task={task} onDelete={() => setTaskToDelete(task)} />
                        </li>
                    ))}
                </ul>
            )}

            <ConfirmDialog
                open={taskToDelete !== null}
                title="Hapus tugas?"
                description={`"${taskToDelete?.title ?? ""}" akan dihapus permanen.`}
                isPending={deletePending}
                onCancel={() => setTaskToDelete(null)}
                onConfirm={() => {
                    if (!taskToDelete) return;
                    deleteTask(taskToDelete.id);
                    setTaskToDelete(null);
                }}
            />
        </section>
    )
}

export default TaskListPage

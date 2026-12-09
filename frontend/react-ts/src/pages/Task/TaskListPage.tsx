import ConfirmDialog from "@/components/ui/ConfirmDialog";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import LoadingState from "@/components/ui/LoadingState";
import TaskFilter from "@/features/tasks/components/TaskFilter";
import TaskForm from "@/features/tasks/components/TaskForm";
import TaskItem from "@/features/tasks/components/TaskItem"
import TaskSummary from "@/features/tasks/components/TaskSummary";
import { useDeleteTask } from "@/features/tasks/hooks/useDeleteTask";
import { useTasks } from "@/features/tasks/hooks/useTasks"
import type { Task } from "@/features/tasks/schema";
import { useTaskFilterStore } from "@/features/tasks/store";
import { sortTask } from "@/features/tasks/utils";
import { useState } from "react";

function TaskListPage() {
    const { data, isPending, error } = useTasks();
    const { mutate: deleteTask, isPending: deletePending, error: deleteError } = useDeleteTask();

    const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

    const priority = useTaskFilterStore((state) => state.priority);
    const search = useTaskFilterStore((state) => state.search);
    const sort = useTaskFilterStore((state) => state.sort);

    if (isPending) return <LoadingState />

    if (error && !data) return <ErrorState message={error.message} />

    const keyword = search.trim().toLowerCase();

    const filteredTasks = sortTask(
        data.filter(
            (task) =>
                (priority === "all" || task.priority === priority) &&
                task.title.toLowerCase().includes(keyword)
        ),
        sort
    )

    let emptyMessage: string | null = null;
    if (data.length === 0) emptyMessage = "Belum ada tugas. Tambahkan yang pertama di atas!";
    else if (filteredTasks.length === 0) emptyMessage = "Tidak ada hasil filter";

    const doneCount = data.filter((task) => task.completed).length;

    return (
        <section className="flex flex-col gap-4">
            <div>
                <h1 className="text-3xl font-bold text-blue-600">Daftar Tugas</h1>
                <p className="text-sm text-gray-500">{doneCount} dari {data.length} tugas selesai</p>
            </div>

            <TaskSummary tasks={data} />

            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                <TaskForm />
            </div>

            <TaskFilter />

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

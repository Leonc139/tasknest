import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import LoadingState from "@/components/ui/LoadingState";
import TaskFilter from "@/features/tasks/components/TaskFilter";
import TaskForm from "@/features/tasks/components/TaskForm";
import TaskItem from "@/features/tasks/components/TaskItem"
import { useDeleteTask } from "@/features/tasks/hooks/useDeleteTask";
import { useTasks } from "@/features/tasks/hooks/useTasks"
import { useTaskFilterStore } from "@/features/tasks/store";

function TaskListPage() {
    const { data, isPending, error } = useTasks();
    const { mutate: deleteTask, error: deleteError } = useDeleteTask();

    const priority = useTaskFilterStore((state) => state.priority);

    if (isPending) return <LoadingState />

    if (error && !data) return <ErrorState message={error.message} />

    const filteredTasks = data.filter(
        (task) => priority === "all" || task.priority === priority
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
                            <TaskItem task={task} onDelete={deleteTask} />
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}

export default TaskListPage

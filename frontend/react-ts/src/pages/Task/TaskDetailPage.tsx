import TaskEditForm from "@/features/tasks/components/TaskEditForm";
import { useTasks } from "@/features/tasks/hooks/useTasks"
import { Link, useParams } from "react-router"
import { CircleArrowLeft } from "lucide-react";
import Badge from "@/components/ui/Badge";
import LoadingState from "@/components/ui/LoadingState";
import ErrorState from "@/components/ui/ErrorState";

function TaskDetailPage() {
    const { id } = useParams()

    const { data, isPending, error } = useTasks();

    const taskById = data?.find((task) => task.id === Number(id));

    if (isPending) return <LoadingState />

    if (error) return <ErrorState message={error.message} />

    if (!taskById) return <p>Task tidak ditemukan.</p>

    return (
        <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2 self-start text-sm text-gray-500 hover:text-blue-600">
                <CircleArrowLeft aria-hidden="true" className="size-4" />
                Kembali ke daftar
            </Link>

            <div className="flex flex-col gap-2">
                <h1 className="text-2xl font-bold wrap-anywhere">{taskById.title}</h1>
                <Badge priority={taskById.priority} className="self-start" />
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                <h2 className="mb-3 font-semibold">Ubah tugas</h2>
                <TaskEditForm key={taskById.id} task={taskById} />
            </div>
        </div>
    )
}

export default TaskDetailPage
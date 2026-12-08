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
        <div className="flex flex-col gap-2">
            <Link to="/" className="flex gap-2">
                <CircleArrowLeft aria-hidden="true" />
                <span className="underline">Kembali ke daftar</span>
            </Link>
            <h1 className="text-3xl font-bold">Task Detail</h1>

            <div>{taskById.title}</div>
            <Badge priority={taskById.priority} className="self-start" />

            <TaskEditForm key={taskById.id} task={taskById} />
        </div>
    )
}

export default TaskDetailPage
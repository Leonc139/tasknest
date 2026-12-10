import ErrorState from "@/components/ui/ErrorState";
import LoadingState from "@/components/ui/LoadingState";
import TaskForm from "@/features/tasks/components/TaskForm";
import { useCreateTask } from "@/features/tasks/hooks/useCreateTask";
import { useTasks } from "@/features/tasks/hooks/useTasks";
import { useUpdateTask } from "@/features/tasks/hooks/useUpdateTask";
import type { TaskFormValues } from "@/features/tasks/schema";
import { CircleArrowLeft } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router";

const emptyValues: TaskFormValues = { title: "", priority: "low", dueDate: "", description: "", categoryId: null };

function TaskFormPage() {
    const { id } = useParams();
    const isEdit = id !== undefined;
    const navigate = useNavigate();

    const { data, isPending, error } = useTasks();
    const { mutate: createTask, isPending: isCreating, error: createError } = useCreateTask();
    const { mutate: updateTask, isPending: isSaving, error: saveError } = useUpdateTask();

    const task = isEdit ? data?.find((item) => item.id === Number(id)) : undefined;

    if (isEdit && isPending) return <LoadingState />
    if (isEdit && error) return <ErrorState message={error.message} />
    if (isEdit && !task) return <p>Task tidak ditemukan</p>

    const defaultValues: TaskFormValues = task
        ? { title: task.title, priority: task.priority, dueDate: task.dueDate ?? "", description: task.description ?? "", categoryId: task.categoryId } : emptyValues;

    const handleSubmit = (values: TaskFormValues) => {
        if (task) {
            updateTask(
                { id: task.id, data: values },
                { onSuccess: () => navigate(`/tasks/${task.id}`) }
            )
        } else {
            createTask(
                { ...values, completed: false },
                { onSuccess: () => navigate("/") }
            )
        }
    }

    return (
        <div className="flex flex-col gap-4">
            <Link
                to={isEdit ? `/tasks/${id}` : "/"}
                className="flex items-center gap-2 self-start text-sm text-gray-500 hover:text-blue-600"
            >
                <CircleArrowLeft aria-hidden="true" className="size-4" />
                {isEdit ? "Kembali ke detail" : "Kembali ke daftar"}
            </Link>

            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                <h1 className="mb-4 text-2xl font-bold">
                    {isEdit ? "Ubah tugas" : "Tambah tugas"}
                </h1>

                <TaskForm
                    defaultValues={defaultValues}
                    onSubmit={handleSubmit}
                    submitLabel={isEdit ? "Simpan" : "Tambah"}
                    isPending={isEdit ? isSaving : isCreating}
                    error={(isEdit ? saveError : createError)?.message}
                />
            </div>
        </div>
    )
}

export default TaskFormPage;
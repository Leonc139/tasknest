import ErrorState from "@/components/ui/ErrorState";
import LoadingState from "@/components/ui/LoadingState";
import { useToast } from "@/components/ui/toast/useToast";
import { useCreateCategory } from "@/features/categories/hooks/useCreateCategory";
import TaskForm from "@/features/tasks/components/TaskForm";
import { useCreateTask } from "@/features/tasks/hooks/useCreateTask";
import { useTasks } from "@/features/tasks/hooks/useTasks";
import { useUpdateTask } from "@/features/tasks/hooks/useUpdateTask";
import type { TaskFormValues, TaskInput } from "@/features/tasks/schema";
import { CircleArrowLeft } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router";

const emptyValues: TaskFormValues = { title: "", priority: "low", dueDate: "", description: "", categoryId: null, newCategoryName: "" };

function TaskFormPage() {
    const { id } = useParams();
    const isEdit = id !== undefined;
    const navigate = useNavigate();
    const { toast } = useToast();

    const { data, isPending, error } = useTasks();
    const { mutate: createTask, isPending: isCreating, error: createError } = useCreateTask();
    const { mutate: updateTask, isPending: isSaving, error: saveError } = useUpdateTask();
    const {
        mutate: createCategory,
        isPending: isCreatingCategory,
        error: categoryError,
    } = useCreateCategory();

    const task = isEdit ? data?.find((item) => item.id === Number(id)) : undefined;

    if (isEdit && isPending) return <LoadingState />
    if (isEdit && error) return <ErrorState message={error.message} />
    if (isEdit && !task) return <p>Task tidak ditemukan</p>

    const defaultValues: TaskFormValues = task
        ? {
            title: task.title,
            priority: task.priority,
            dueDate: task.dueDate ?? "",
            description: task.description ?? "",
            categoryId: task.categoryId,
            newCategoryName: "",
        }
        : emptyValues;

    // simpan tugas (tambah atau ubah); data sudah tanpa newCategoryName
    const saveTask = (data: TaskInput) => {
        if (task) {
            updateTask(
                { id: task.id, data },
                {
                    onSuccess: () => {
                        toast("Tugas diperbarui");
                        navigate(`/tasks/${task.id}`);
                    }
                }
            )
        } else {
            createTask(
                { ...data, completed: false },
                {
                    onSuccess: () => {
                        toast("Tugas ditambahkan");
                        navigate("/");
                    }
                }
            )
        }
    }

    const handleSubmit = ({ newCategoryName, ...data }: TaskFormValues) => {
        // tidak ada kategori baru: langsung simpan tugas
        if (newCategoryName === "") {
            saveTask(data);
            return;
        }

        // ada kategori baru: buat dulu, lalu simpan tugas dengan id-nya
        createCategory(
            { name: newCategoryName },
            { onSuccess: (category) => saveTask({ ...data, categoryId: category.id }) }
        )
    }

    return (
        <div className="flex flex-col gap-4">
            <Link
                to={isEdit ? `/tasks/${id}` : "/"}
                className="flex items-center gap-2 self-start text-sm text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
            >
                <CircleArrowLeft aria-hidden="true" className="size-4" />
                {isEdit ? "Kembali ke detail" : "Kembali ke daftar"}
            </Link>

            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                <h1 className="mb-4 text-2xl font-bold">
                    {isEdit ? "Ubah tugas" : "Tambah tugas"}
                </h1>

                <TaskForm
                    defaultValues={defaultValues}
                    onSubmit={handleSubmit}
                    submitLabel={isEdit ? "Simpan" : "Tambah"}
                    cancelTo={isEdit ? `/tasks/${id}` : "/"}
                    isPending={isCreatingCategory || (isEdit ? isSaving : isCreating)}
                    error={(categoryError ?? (isEdit ? saveError : createError))?.message}
                />
            </div>
        </div>
    )
}

export default TaskFormPage;
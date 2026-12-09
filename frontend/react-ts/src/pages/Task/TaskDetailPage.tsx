import { useState } from "react";
import { Link, useParams } from "react-router";
import { CalendarDays, CircleArrowLeft, Pencil } from "lucide-react";
import clsx from "clsx";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import ErrorState from "@/components/ui/ErrorState";
import LoadingState from "@/components/ui/LoadingState";
import Modal from "@/components/ui/Modal";
import TaskForm from "@/features/tasks/components/TaskForm";
import { useTasks } from "@/features/tasks/hooks/useTasks";
import { useUpdateTask } from "@/features/tasks/hooks/useUpdateTask";
import { isOverdue } from "@/features/tasks/utils";
import { displayDate } from "@/lib/date";

function TaskDetailPage() {
    const { id } = useParams();

    const [isEditOpen, setIsEditOpen] = useState(false);

    const { data, isPending, error } = useTasks();
    const { mutate, isPending: isSaving, error: saveError, reset: resetSave } = useUpdateTask();

    const task = data?.find((item) => item.id === Number(id));

    if (isPending) return <LoadingState />;

    if (error) return <ErrorState message={error.message} />;

    if (!task) return <p>Task tidak ditemukan.</p>;

    const overdue = isOverdue(task);

    return (
        <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2 self-start text-sm text-gray-500 hover:text-blue-600">
                <CircleArrowLeft aria-hidden="true" className="size-4" />
                Kembali ke daftar
            </Link>

            <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                    <h1 className={clsx("text-2xl font-bold wrap-anywhere", task.completed && "text-gray-400 line-through")}>
                        {task.title}
                    </h1>
                    <Button
                        variant="secondary"
                        onClick={() => { resetSave(); setIsEditOpen(true); }}
                        className="flex shrink-0 items-center gap-2"
                    >
                        <Pencil aria-hidden="true" className="size-4" />
                        Ubah
                    </Button>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-sm">
                    <Badge priority={task.priority} />
                    {task.dueDate && (
                        <span className={clsx("flex items-center gap-1", overdue ? "text-red-600" : "text-gray-500")}>
                            <CalendarDays aria-hidden="true" className="size-4" />
                            {overdue && "Terlambat · "}
                            {displayDate(task.dueDate)}
                        </span>
                    )}
                </div>

                {task.description ? (
                    <p className="whitespace-pre-wrap text-gray-700 wrap-anywhere">{task.description}</p>
                ) : (
                    <p className="text-sm text-gray-400">Tidak ada catatan.</p>
                )}
            </div>

            <Modal open={isEditOpen} title="Ubah tugas" onClose={() => setIsEditOpen(false)}>
                <TaskForm
                    defaultValues={{
                        title: task.title,
                        priority: task.priority,
                        dueDate: task.dueDate ?? "",
                        description: task.description ?? "",
                    }}
                    submitLabel="Simpan"
                    isPending={isSaving}
                    error={saveError?.message}
                    onSubmit={(data) =>
                        mutate({ id: task.id, data }, { onSuccess: () => setIsEditOpen(false) })
                    }
                />
            </Modal>
        </div>
    );
}

export default TaskDetailPage;
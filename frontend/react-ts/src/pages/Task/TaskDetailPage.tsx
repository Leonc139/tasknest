import { Link, useParams } from "react-router";
import { CalendarDays, CircleArrowLeft, CircleCheck, Clock, Pencil } from "lucide-react";
import clsx from "clsx";
import Badge from "@/components/ui/Badge";
import ErrorState from "@/components/ui/ErrorState";
import LoadingState from "@/components/ui/LoadingState";
import Button from "@/components/ui/button/Button";
import { priorityDots } from "@/features/tasks/constants";
import { useTasks } from "@/features/tasks/hooks/useTasks";
import { useToggleTask } from "@/features/tasks/hooks/useToggleTask";
import { isOverdue } from "@/features/tasks/utils";
import { displayDate } from "@/lib/date";
import { buttonClasses } from "@/components/ui/button/buttonClasses";
import CategoryBadge from "@/features/categories/components/CategoryBadge";
import SubtaskList from "@/features/subtasks/components/SubtaskList";

function TaskDetailPage() {
    const { id } = useParams();

    const { data, isPending, error } = useTasks();
    const { mutate: toggle, isPending: isToggling, error: toggleError } = useToggleTask();

    const task = data?.find((item) => item.id === Number(id));

    if (isPending) return <LoadingState />;

    if (error) return <ErrorState message={error.message} />;

    if (!task) return <p>Task tidak ditemukan.</p>;

    const overdue = isOverdue(task);

    return (
        <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2 self-start text-sm text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400">
                <CircleArrowLeft aria-hidden="true" className="size-4" />
                Kembali ke daftar
            </Link>

            <article className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
                {/* Garis warna prioritas */}
                <div aria-hidden="true" className={clsx("h-1.5", priorityDots[task.priority])} />

                {/* Kepala: judul, status, tombol ubah */}
                <div className="flex items-start justify-between gap-3 p-4 sm:p-5">
                    <div className="min-w-0">
                        <h1 className={clsx("text-xl font-bold wrap-anywhere sm:text-2xl", task.completed && "text-gray-400 line-through dark:text-gray-500")}>
                            {task.title}
                        </h1>
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                            <span
                                className={clsx(
                                    "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium sm:text-sm",
                                    task.completed
                                        ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200"
                                        : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300",
                                )}
                            >
                                {task.completed
                                    && <CircleCheck aria-hidden="true" className="size-3.5" />}
                                {task.completed ? "Selesai" : "Belum selesai"}
                            </span>

                            {overdue && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-700 sm:text-sm dark:bg-red-900 dark:text-red-200">
                                    <Clock aria-hidden="true" className="size-3.5" />
                                    Terlambat
                                </span>
                            )}
                        </div>
                    </div>
                    <Link
                        to={`/tasks/${task.id}/edit`}
                        aria-label="Ubah tugas"
                        className={buttonClasses("secondary", "flex shrink-0 items-center gap-2")}
                    >
                        <Pencil aria-hidden="true" className="size-4" />
                        <span className="hidden sm:inline">Ubah</span>
                    </Link>
                </div>

                {/* Info: prioritas, tenggat, kategori */}
                <dl className="grid gap-2 border-t border-gray-100 p-4 sm:grid-cols-3 sm:gap-4 sm:p-5 dark:border-gray-800">
                    <div className="flex items-center justify-between sm:block">
                        <dt className="text-xs font-medium uppercase tracking-wide text-gray-400 dark:text-gray-500">Prioritas</dt>
                        <dd className="flex min-h-7 items-center text-sm sm:mt-1.5"><Badge priority={task.priority} /></dd>
                    </div>

                    <div className="flex items-center justify-between sm:block">
                        <dt className="text-xs font-medium uppercase tracking-wide text-gray-400 dark:text-gray-500">Tenggat</dt>
                        <dd className="flex min-h-7 items-center text-sm sm:mt-1.5">
                            {task.dueDate ? (
                                <span className={clsx("flex items-center gap-1.5", overdue ? "font-medium text-red-600 dark:text-red-400" : "text-gray-700 dark:text-gray-200")}>
                                    <CalendarDays aria-hidden="true" className="size-4" />
                                    {displayDate(task.dueDate)}
                                </span>
                            ) : (
                                <span className="text-gray-400 dark:text-gray-500">-</span>
                            )}
                        </dd>
                    </div>

                    <div className="flex items-center justify-between sm:block">
                        <dt className="text-xs font-medium uppercase tracking-wide text-gray-400 dark:text-gray-500">Kategori</dt>
                        <dd className="flex min-h-7 items-center text-sm sm:mt-1.5">
                            {task.categoryId === null
                                ? <span className="text-sm text-gray-400 dark:text-gray-500">-</span>
                                : <CategoryBadge categoryId={task.categoryId} />}
                        </dd>
                    </div>
                </dl>

                {/* Catatan */}
                <div className="border-t border-gray-100 p-4 sm:p-5 dark:border-gray-800">
                    <h2 className="text-xs font-medium uppercase tracking-wide text-gray-400 dark:text-gray-500">Catatan</h2>
                    {task.description ? (
                        <p className="mt-2 whitespace-pre-wrap rounded-lg bg-gray-50 p-3 text-gray-700 wrap-anywhere dark:bg-gray-800 dark:text-gray-200">
                            {task.description}
                        </p>
                    ) : (
                        <p className="mt-2 text-sm text-gray-400 dark:text-gray-500">Tidak ada catatan.</p>
                    )}
                </div>

                <SubtaskList taskId={task.id} />

                {/* Aksi cepat */}
                <div className="border-t border-gray-100 bg-gray-50 p-4 sm:px-5 dark:border-gray-800 dark:bg-gray-950/50">
                    <Button
                        variant={task.completed ? "secondary" : "primary"}
                        disabled={isToggling}
                        onClick={() => toggle({ id: task.id, completed: !task.completed })}
                        className="flex w-full items-center justify-center gap-2"
                    >
                        <CircleCheck aria-hidden="true" className="size-4" />
                        {task.completed ? "Tandai belum selesai" : "Tandai selesai"}
                    </Button>
                    {toggleError && (
                        <p role="alert" className="mt-2 text-sm text-red-600 dark:text-red-400">{toggleError.message}</p>
                    )}
                </div>
            </article>
        </div>
    );
}

export default TaskDetailPage;
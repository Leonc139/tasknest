import { Link, useParams } from "react-router";
import { CalendarDays, CircleArrowLeft, CircleCheck, Clock, Pencil } from "lucide-react";
import clsx from "clsx";
import Badge from "@/components/ui/Badge";
import ErrorState from "@/components/ui/ErrorState";
import LoadingState from "@/components/ui/LoadingState";
import { useTasks } from "@/features/tasks/hooks/useTasks";
import { isOverdue } from "@/features/tasks/utils";
import { displayDate } from "@/lib/date";
import { buttonClasses } from "@/components/ui/button/buttonClasses";
import CategoryBadge from "@/features/categories/components/CategoryBadge";

function TaskDetailPage() {
    const { id } = useParams();

    const { data, isPending, error } = useTasks();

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

            <article className="rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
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
                <dl className="grid gap-4 border-t border-gray-100 p-4 sm:grid-cols-3 sm:p-5 dark:border-gray-800">
                    <div>
                        <dt className="text-xs font-medium uppercase tracking-wide text-gray-400 dark:text-gray-500">Prioritas</dt>
                        <dd className="mt-1.5 flex min-h-7 items-center text-sm"><Badge priority={task.priority} /></dd>
                    </div>

                    <div>
                        <dt className="text-xs font-medium uppercase tracking-wide text-gray-400 dark:text-gray-500">Tenggat</dt>
                        <dd className="mt-1.5 flex min-h-7 items-center text-sm">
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

                    <div>
                        <dt className="text-xs font-medium uppercase tracking-wide text-gray-400 dark:text-gray-500">Kategori</dt>
                        <dd className="mt-1.5 flex min-h-7 items-center text-sm">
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
            </article>
        </div>
    );
}

export default TaskDetailPage;
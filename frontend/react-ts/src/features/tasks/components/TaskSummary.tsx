import type { Task } from "@/features/tasks/schema";
import { isDueToday, isOverdue } from "@/features/tasks/utils";
import clsx from "clsx";

type TaskSummaryProps = { tasks: Task[] }

export default function TaskSummary({ tasks }: TaskSummaryProps) {
    const todayCount = tasks.filter(isDueToday).length;
    const overdueCount = tasks.filter(isOverdue).length;
    const doneCount = tasks.filter((task) => task.completed).length;

    const items = [
        { label: "Hari ini", value: todayCount, highlight: false },
        { label: "Terlambat", value: overdueCount, highlight: overdueCount > 0 },
        { label: "Selesai", value: doneCount, highlight: false },
    ]

    return (
        <div className="grid grid-cols-3 gap-3">
            {items.map((item) => (
                <div key={item.label} className="rounded-xl border border-gray-200 bg-white p-3 text-center shadow-sm sm:p-4 dark:border-gray-800 dark:bg-gray-900">
                    <p className={clsx("text-xl font-bold sm:text-2xl", item.highlight && "text-red-600 dark:text-red-400")}>
                        {item.value}
                    </p>
                    <p className="text-xs text-gray-500 sm:text-sm dark:text-gray-400">{item.label}</p>
                </div>
            ))}
        </div>
    )
}
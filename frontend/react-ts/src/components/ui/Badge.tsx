import { priorityLabels, priorityStyles } from "@/features/tasks/constants";
import type { Task } from "@/features/tasks/schema";
import clsx from "clsx";
import type { ComponentProps } from "react";

type BadgeProps = ComponentProps<"span"> & {
    priority: Task["priority"]
}

const Badge = ({ priority, className, ...props }: BadgeProps) => {
    return (
        <span
            className={clsx("rounded-full px-2 text-xs sm:text-sm", priorityStyles[priority], className)}
            {...props}
        >
            {priorityLabels[priority]}
        </span>
    )
}

export default Badge;
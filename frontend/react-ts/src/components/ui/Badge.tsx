import { priorityStyles } from "@/features/tasks/constants";
import type { Task } from "@/features/tasks/schema";
import { capitalize } from "@/lib/format";
import clsx from "clsx";
import type { ComponentProps } from "react";

type BadgeProps = ComponentProps<"span"> & {
    priority: Task["priority"]
}

const Badge = ({ priority, className, ...props }: BadgeProps) => {
    return (
        <span
            className={clsx("rounded-full px-2", priorityStyles[priority], className)}
            {...props}
        >
            {capitalize(priority)}
        </span>
    )
}

export default Badge;
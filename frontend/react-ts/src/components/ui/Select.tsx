import clsx from "clsx";
import type { ComponentProps } from "react";

type SelectProps = ComponentProps<"select">

const Select = ({ className, ...props }: SelectProps) => {
    return (
        <select
            className={clsx("p-2", className)}
            {...props}
        />
    )
}

export default Select;
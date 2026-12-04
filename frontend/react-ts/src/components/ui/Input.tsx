import clsx from "clsx";
import type { ComponentProps } from "react";

type InputProps = ComponentProps<"input">

const Input = ({ className, ...props }: InputProps) => {
    return (
        <input
            className={clsx("p-2", className)}
            {...props}
        />
    )
}

export default Input;
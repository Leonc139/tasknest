import clsx from "clsx";

export type Variant = "primary" | "danger" | "secondary";

const buttonStyles: Record<Variant, string> = {
    primary: "bg-blue-500 text-white disabled:bg-gray-400 disabled:text-gray-600 hover:bg-blue-600",
    danger: "bg-red-500 text-white disabled:bg-gray-400 disabled:text-gray-600 hover:bg-red-600",
    secondary: "border border-blue-400 bg-white text-black disabled:bg-gray-400 disabled:text-gray-600 hover:bg-blue-50",
};

export function buttonClasses(variant: Variant = "primary", className?: string) {
    return clsx(
        "rounded-md px-3 py-2 text-sm font-medium sm:px-4 cursor-pointer disabled:cursor-not-allowed",
        buttonStyles[variant],
        className,
    );
}
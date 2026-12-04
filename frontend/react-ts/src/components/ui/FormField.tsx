import { useId, type ReactNode } from "react";

type FieldProps = {
    id: string;
    "aria-invalid": boolean;
    "aria-describedby": string | undefined;
}

type FormFieldProps = {
    label: string;
    error?: string;
    children: (fieldProps: FieldProps) => ReactNode;
}

function FormField({ label, error, children }: FormFieldProps) {
    const id = useId();
    const errorId = `${id}-error`;

    return (
        <div className="flex gap-2">
            <label htmlFor={id} className="flex items-center w-20">{label}</label>
            <div className="flex flex-col gap-1">
                {children({
                    id,
                    "aria-invalid": !!error,
                    "aria-describedby": error ? errorId : undefined,
                })}
                {error && <p id={errorId} role="alert">{error}</p>}
            </div>
        </div>
    )
}

export default FormField
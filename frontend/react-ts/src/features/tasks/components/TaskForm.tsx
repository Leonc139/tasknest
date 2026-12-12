import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";
import { Controller, useForm, useWatch } from "react-hook-form";
import { Link } from "react-router";
import Button from "@/components/ui/button/Button";
import { buttonClasses } from "@/components/ui/button/buttonClasses";
import DatePicker from "@/components/ui/DatePicker";
import FormField from "@/components/ui/FormField";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import { priorityChoiceStyles, priorityDots, priorityLabels } from "@/features/tasks/constants";
import { taskFormSchema, taskSchema, type TaskFormValues } from "@/features/tasks/schema";
import CategoryField from "@/features/categories/components/CategoryField";

const priorityOptions = taskSchema.shape.priority.options;

type TaskFormProps = {
    defaultValues: TaskFormValues;
    onSubmit: (data: TaskFormValues) => void;
    submitLabel: string;
    cancelTo: string;
    isPending: boolean;
    error?: string | undefined;
}

export default function TaskForm({
    defaultValues,
    onSubmit,
    submitLabel,
    cancelTo,
    isPending,
    error,
}: TaskFormProps) {
    const {
        register,
        handleSubmit,
        control,
        setValue,
        formState: { errors },
    } = useForm<TaskFormValues>({
        resolver: zodResolver(taskFormSchema),
        defaultValues,
    });

    const newCategoryName = useWatch({ control, name: "newCategoryName" });

    return (
        <form className="flex flex-col gap-3" onSubmit={handleSubmit(onSubmit)}>
            <FormField label="Judul" error={errors.title?.message}>
                {(fieldProps) => (
                    <Input
                        type="text"
                        placeholder="Tulis judul tugas..."
                        {...fieldProps}
                        {...register("title")}
                    />
                )}
            </FormField>

            <fieldset className="flex flex-col gap-1">
                <legend className="text-sm font-medium text-gray-700 dark:text-gray-200">Prioritas</legend>
                <div className="mt-1 grid grid-cols-3 gap-2">
                    {priorityOptions.map((priority) => (
                        <label key={priority} className="cursor-pointer">
                            <input
                                type="radio"
                                value={priority}
                                className="peer sr-only"
                                {...register("priority")}
                            />
                            <span
                                className={clsx(
                                    "flex items-center justify-center gap-2 rounded-md border border-gray-300 px-2 py-2 text-sm text-gray-600 transition hover:bg-gray-50 peer-checked:font-semibold peer-checked:text-gray-900 peer-focus-visible:ring-2 peer-focus-visible:ring-blue-200 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:peer-checked:text-gray-100 dark:peer-focus-visible:ring-blue-900",
                                    priorityChoiceStyles[priority],
                                )}
                            >
                                <span aria-hidden="true" className={clsx("size-2.5 rounded-full", priorityDots[priority])} />
                                {priorityLabels[priority]}
                            </span>
                        </label>
                    ))}
                </div>
                {errors.priority?.message && (
                    <p role="alert" className="text-sm text-red-600 dark:text-red-400">{errors.priority.message}</p>
                )}
            </fieldset>

            <div className="grid gap-3 sm:grid-cols-2">
            <Controller
                control={control}
                name="categoryId"
                render={({ field }) => (
                    <FormField
                        label="Kategori (opsional)"
                        error={errors.categoryId?.message ?? errors.newCategoryName?.message}
                    >
                        {(fieldProps) => (
                            <CategoryField
                                {...fieldProps}
                                value={field.value}
                                newName={newCategoryName}
                                onSelect={(categoryId) => {
                                    field.onChange(categoryId);
                                    setValue("newCategoryName", "");
                                }}
                                onCreateName={(name) => {
                                    field.onChange(null);
                                    setValue("newCategoryName", name, { shouldValidate: true });
                                }}
                            />
                        )}
                    </FormField>
                )}
            />

            <Controller
                control={control}
                name="dueDate"
                render={({ field }) => (
                    <FormField label="Tenggat (opsional)" error={errors.dueDate?.message}>
                        {(fieldProps) => (
                            <DatePicker
                                {...fieldProps}
                                disablePast
                                value={field.value ?? ""}
                                onChange={field.onChange}
                            />
                        )}
                    </FormField>
                )}
            />
            </div>

            <FormField label="Catatan (opsional)" error={errors.description?.message}>
                {(fieldProps) => (
                    <Textarea
                        rows={3}
                        placeholder="Tambahkan catatan..."
                        {...fieldProps}
                        {...register("description")}
                    />
                )}
            </FormField>

            {error && (
                <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-600 dark:bg-red-950 dark:text-red-300">
                    {error}
                </p>
            )}

            <div className="flex gap-3 border-t border-gray-100 pt-4 dark:border-gray-800">
                <Button type="submit" disabled={isPending} className="flex-1 sm:flex-none">
                    {isPending ? "Menyimpan..." : submitLabel}
                </Button>
                <Link to={cancelTo} className={buttonClasses("secondary", "flex-1 text-center sm:flex-none")}>
                    Batal
                </Link>
            </div>
        </form>
    );
}
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm, useWatch } from "react-hook-form";
import Button from "@/components/ui/button/Button";
import DatePicker from "@/components/ui/DatePicker";
import FormField from "@/components/ui/FormField";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import { priorityLabels } from "@/features/tasks/constants";
import { taskFormSchema, taskSchema, type TaskFormValues } from "@/features/tasks/schema";
import CategoryField from "@/features/categories/components/CategoryField";

const priorityOptions = taskSchema.shape.priority.options;

type TaskFormProps = {
    defaultValues: TaskFormValues;
    onSubmit: (data: TaskFormValues) => void;
    submitLabel: string;
    isPending: boolean;
    error?: string | undefined;
}

export default function TaskForm({
    defaultValues,
    onSubmit,
    submitLabel,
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

            <FormField label="Prioritas" error={errors.priority?.message}>
                {(fieldProps) => (
                    <Select {...fieldProps} {...register("priority")}>
                        {priorityOptions.map((priority) => (
                            <option key={priority} value={priority}>
                                {priorityLabels[priority]}
                            </option>
                        ))}
                    </Select>
                )}
            </FormField>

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

            <Button type="submit" disabled={isPending} className="self-start">
                {isPending ? "Menyimpan..." : submitLabel}
            </Button>
        </form>
    );
}
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { taskSchema, updateTaskSchema, type Task, type UpdateTaskInput } from '@/features/tasks/schema';
import Button from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import { useUpdateTask } from "@/features/tasks/hooks/useUpdateTask";
import Select from "@/components/ui/Select";
import Input from "@/components/ui/Input";
import { priorityLabels } from "@/features/tasks/constants";
import DatePicker from "@/components/ui/DatePicker";

type TaskEditFormProps = { task: Task }

const priorityOptions = taskSchema.shape.priority.options;

export default function TaskEditForm({ task }: TaskEditFormProps) {
    const {
        register,
        control,
        handleSubmit,
        formState: { errors }
    } = useForm<UpdateTaskInput>({
        resolver: zodResolver(updateTaskSchema),
        defaultValues: { title: task.title, priority: task.priority, dueDate: task.dueDate },
    });

    const { mutate, isPending, isSuccess, error } = useUpdateTask()

    const onSubmit = (data: UpdateTaskInput) => {
        mutate({ id: task.id, data });
    };

    return (
        <form className="flex flex-col gap-3" onSubmit={handleSubmit(onSubmit)}>
            <FormField
                label="Judul"
                error={errors.title?.message}
            >
                {(fieldProps) => (
                    <Input
                        type="text"
                        placeholder="Tulis judul tugas..."
                        {...fieldProps}
                        {...register("title")}
                    />
                )}
            </FormField>
            <FormField
                label="Prioritas"
                error={errors.priority?.message}
            >
                {(fieldProps) => (
                    <Select
                        {...fieldProps}
                        {...register("priority")}
                    >
                        {priorityOptions.map((priority) => {
                            return (
                                <option key={priority} value={priority}>
                                    {priorityLabels[priority]}
                                </option>
                            )
                        })}
                    </Select>
                )}
            </FormField>

            <Controller
                control={control}
                name="dueDate"
                render={({ field }) => (
                    <FormField label="Tenggat (opsional)" error={errors.dueDate?.message}>
                        {(fieldProps) => (
                            <DatePicker
                                {...fieldProps}
                                value={field.value ?? ""}
                                disablePast
                                onChange={field.onChange}
                            />
                        )}
                    </FormField>
                )}
            />

            {error && (
                <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-600">
                    {error.message}
                </p>
            )}

            {isSuccess && (
                <p role="status" className="rounded-md bg-green-50 p-3 text-sm text-green-600">
                    Perubahan tersimpan
                </p>
            )}

            <Button
                type="submit"
                disabled={isPending}
                className="self-start"
            >
                {isPending ? "Menyimpan..." : "Simpan"}
            </Button>
        </form>
    )
}

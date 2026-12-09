import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createTaskSchema, taskSchema, type CreateTaskInput } from '@/features/tasks/schema';
import { useCreateTask } from '@/features/tasks/hooks/useCreateTask';
import Button from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import Select from "@/components/ui/Select";
import Input from "@/components/ui/Input";
import { priorityLabels } from "@/features/tasks/constants";
import DatePicker from "@/components/ui/DatePicker";

const priorityOptions = taskSchema.shape.priority.options;

export default function TaskForm() {
    const {
        register,
        handleSubmit,
        reset,
        control,
        formState: { errors }
    } = useForm<CreateTaskInput>({
        resolver: zodResolver(createTaskSchema),
        defaultValues: { title: "", completed: false, priority: "low", dueDate: "" },
    });

    const { mutate, isPending } = useCreateTask()

    const onSubmit = (data: CreateTaskInput) => {
        mutate(data, {
            onSuccess: () => {
                reset();
            }
        });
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

            <Button
                type="submit"
                disabled={isPending}
                className="self-start"
            >
                {isPending ? "Menambah..." : "Tambah"}
            </Button>
        </form>
    )
}

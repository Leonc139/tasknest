import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { taskSchema, updateTaskSchema, type Task, type UpdateTaskInput } from '@/features/tasks/schema';
import Button from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import { useUpdateTask } from "@/features/tasks/hooks/useUpdateTask";
import { capitalize } from "@/lib/format";
import Select from "@/components/ui/Select";
import Input from "@/components/ui/Input";

type TaskEditFormProps = { task: Task }

const priorityOptions = taskSchema.shape.priority.options;

export default function TaskEditForm({ task }: TaskEditFormProps) {
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<UpdateTaskInput>({
        resolver: zodResolver(updateTaskSchema),
        defaultValues: { title: task.title, priority: task.priority },
    });

    const { mutate, isPending } = useUpdateTask()

    const onSubmit = (data: UpdateTaskInput) => {
        mutate({ id: task.id, data });
    };

    return (
        <form className="flex flex-col gap-3" onSubmit={handleSubmit(onSubmit)}>
            <FormField
                label="Title"
                error={errors.title?.message}
            >
                {(fieldProps) => (
                    <Input
                        type="text"
                        placeholder="Tulis title..."
                        {...fieldProps}
                        {...register("title")}
                    />
                )}
            </FormField>
            <FormField
                label="Priority"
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
                                    {capitalize(priority)}
                                </option>
                            )
                        })}
                    </Select>
                )}
            </FormField>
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

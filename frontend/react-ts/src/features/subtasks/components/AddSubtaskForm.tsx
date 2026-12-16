import { zodResolver } from "@hookform/resolvers/zod";
import { Plus } from "lucide-react";
import { useForm } from "react-hook-form";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/button/Button";
import { useAddSubtask } from "@/features/subtasks/hooks/useAddSubtask";
import { subtaskFormSchema, type SubtaskFormValues } from "@/features/subtasks/schema";

function AddSubtaskForm({ taskId }: { taskId: number }) {
    const { mutate: add, isPending, error } = useAddSubtask();
    const { register, handleSubmit, reset, formState: { errors } } = useForm<SubtaskFormValues>({
        resolver: zodResolver(subtaskFormSchema),
        defaultValues: { title: "" },
    });

    const onSubmit = ({ title }: SubtaskFormValues) => {
        // input dikosongkan hanya kalau berhasil, supaya teks tidak hilang saat gagal
        add({ taskId, title }, { onSuccess: () => reset() });
    };

    const message = errors.title?.message ?? error?.message;

    return (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-3">
            <div className="flex gap-2">
                <Input
                    {...register("title")}
                    aria-label="Langkah baru"
                    aria-invalid={errors.title ? true : undefined}
                    placeholder="Tambah langkah..."
                    autoComplete="off"
                    className="h-10"
                />
                <Button type="submit" disabled={isPending} className="flex h-10 shrink-0 items-center gap-1.5">
                    <Plus aria-hidden="true" className="size-4" />
                    Tambah
                </Button>
            </div>
            {message && <p role="alert" className="mt-1.5 text-sm text-red-600 dark:text-red-400">{message}</p>}
        </form>
    );
}

export default AddSubtaskForm;

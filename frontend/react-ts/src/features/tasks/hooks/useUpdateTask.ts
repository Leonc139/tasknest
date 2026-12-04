import { updateTask } from "@/features/tasks/api";
import type { UpdateTaskInput } from "@/features/tasks/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useUpdateTask() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ id, data }: { id: number, data: UpdateTaskInput }) => updateTask(id, data),
        onSuccess: () => {
            // Invalidate and refetch
            return queryClient.invalidateQueries({ queryKey: ['tasks'] })
        }
    });
}
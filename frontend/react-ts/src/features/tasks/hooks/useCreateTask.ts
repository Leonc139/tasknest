import { createTask } from "@/features/tasks/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useCreateTask() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: createTask,
        onSuccess: () => {
            // Invalidate and refetch
            return queryClient.invalidateQueries({ queryKey: ['tasks'] })
        }
    });
}
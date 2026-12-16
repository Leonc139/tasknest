import { createSubtask } from "@/features/subtasks/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useAddSubtask() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: createSubtask,
        onSuccess: (_data, variables) => {
            return Promise.all([
                queryClient.invalidateQueries({ queryKey: ["subtasks", variables.taskId] }),
                queryClient.invalidateQueries({ queryKey: ["tasks"] }),
            ])
        }
    })
}
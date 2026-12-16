import { toggleSubtask } from "@/features/subtasks/api";
import type { Subtask } from "@/features/subtasks/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useToggleSubtask() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (({ id, completed }: { id: number, completed: boolean, taskId: number }) => toggleSubtask(id, completed)),
        onMutate: async ({ id, completed, taskId }) => {
            await queryClient.cancelQueries({ queryKey: ["subtasks", taskId] })

            // simpan data lama
            const previousSubtasks = queryClient.getQueryData<Subtask[]>(["subtasks", taskId])

            queryClient.setQueryData<Subtask[]>(["subtasks", taskId], (old) => old?.map((subtask) =>
                subtask.id === id ? { ...subtask, completed: completed } : subtask
            ))

            return { previousSubtasks }
        },
        onError: (_error, variables, onMutateResult) => {
            queryClient.setQueryData(["subtasks", variables.taskId], onMutateResult?.previousSubtasks)
        },
        onSettled: (_data, _error, variables) => {
            queryClient.invalidateQueries({ queryKey: ["subtasks", variables.taskId] })
            queryClient.invalidateQueries({ queryKey: ["tasks"] })
        },
    })
}
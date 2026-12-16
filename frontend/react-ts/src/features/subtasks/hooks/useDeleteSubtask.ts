import { deleteSubtask } from "@/features/subtasks/api";
import type { Subtask } from "@/features/subtasks/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeleteSubtask() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ id }: { id: number, taskId: number }) => deleteSubtask(id),
        onMutate: async ({ id, taskId }) => {
            await queryClient.cancelQueries({ queryKey: ["subtasks", taskId] })

            const previousSubtasks = queryClient.getQueryData<Subtask[]>(["subtasks", taskId])

            queryClient.setQueryData<Subtask[]>(["subtasks", taskId],
                (old) => old?.filter((subtask) => subtask.id !== id))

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
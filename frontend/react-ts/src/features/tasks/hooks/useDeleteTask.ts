import { deleteTask } from "@/features/tasks/api";
import type { Task } from "@/features/tasks/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeleteTask() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: deleteTask,
        onMutate: async (id) => {
            await queryClient.cancelQueries({ queryKey: ["tasks"] })

            const previousTasks = queryClient.getQueryData<Task[]>(["tasks"])

            queryClient.setQueryData<Task[]>(["tasks"], (old) =>
                old?.filter((task) => task.id !== id),
            );

            return { previousTasks }
        },
        onError: (_error, _variables, onMutateResult) => {
            queryClient.setQueryData(["tasks"], onMutateResult?.previousTasks)
        },
        onSettled: () => {
            // Invalidate and refetch
            return queryClient.invalidateQueries({ queryKey: ['tasks'] })
        }
    });
}
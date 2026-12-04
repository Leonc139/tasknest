import { toggleTask } from "@/features/tasks/api";
import type { Task } from "@/features/tasks/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useToggleTask() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ id, completed }: { id: number, completed: boolean }) => toggleTask(id, completed),
        onMutate: async ({ id, completed }) => {
            await queryClient.cancelQueries({ queryKey: ["tasks"] })

            const previousTasks = queryClient.getQueryData<Task[]>(["tasks"])

            queryClient.setQueryData<Task[]>(["tasks"], (old) => old?.map((task) =>
                task.id === id ? { ...task, completed: completed } : task
            ))

            return { previousTasks };
        },
        onError: (_error, _variables, onMutateResult) => {
            // server gagal -> kembalikan cache ke data sebelum diubah
            queryClient.setQueryData(["tasks"], onMutateResult?.previousTasks)
        },
        onSettled: () => {
            // Invalidate and refetch
            return queryClient.invalidateQueries({ queryKey: ['tasks'] })
        }
    });
}
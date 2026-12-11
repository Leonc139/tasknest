import { deleteCompletedTasks } from "@/features/tasks/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeleteCompletedTasks() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: deleteCompletedTasks,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
    });
}
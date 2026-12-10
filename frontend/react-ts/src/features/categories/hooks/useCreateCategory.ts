import { createCategory } from "@/features/categories/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useCreateCategory() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: createCategory,
        onSuccess: () => {
            // Invalidate and refetch
            return queryClient.invalidateQueries({ queryKey: ['categories'] })
        }
    });
}
import { deleteCategory } from "@/features/categories/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeleteCategory() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: deleteCategory,
        onSuccess: () => Promise.all([
            queryClient.invalidateQueries({ queryKey: ["categories"] }),
            queryClient.invalidateQueries({ queryKey: ["tasks"] })
        ])
    });
}
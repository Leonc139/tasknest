import { deleteCategory } from "@/features/categories/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeleteCategory() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ id }: { id: number }) => deleteCategory(id),
        onSuccess: () => Promise.all([
            queryClient.invalidateQueries({ queryKey: ["categories"] }),
            queryClient.invalidateQueries({ queryKey: ["tasks"] })
        ])
    });
}
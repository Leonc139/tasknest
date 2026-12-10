import { updateCategory } from "@/features/categories/api";
import type { CategoryFormValues } from "@/features/categories/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useUpdateCategory() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ id, data }: { id: number, data: CategoryFormValues }) => updateCategory(id, data),
        onSuccess: () => {
            // Invalidate and refetch
            return queryClient.invalidateQueries({ queryKey: ['categories'] })
        }
    });
}
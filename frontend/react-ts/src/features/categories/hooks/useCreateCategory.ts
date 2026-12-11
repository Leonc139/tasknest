import { createCategory } from "@/features/categories/api";
import type { Category } from "@/features/categories/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useCreateCategory() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: createCategory,
        onSuccess: (category) => {
            // 1) langsung masukkan ke daftar di cache (tanpa menunggu server lagi)
            queryClient.setQueryData<Category[]>(["categories"], (old = []) =>
                old.some((item) => item.id === category.id) ? old : [...old, category],
            );

            // 2) sinkronkan dengan server di belakang layar (urutan abjad, dan sebagainya)
            void queryClient.invalidateQueries({ queryKey: ["categories"] });
        },
    });
}
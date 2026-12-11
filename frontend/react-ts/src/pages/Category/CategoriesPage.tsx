import ConfirmDialog from "@/components/ui/ConfirmDialog";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import LoadingState from "@/components/ui/LoadingState";
import { useToast } from "@/components/ui/toast/useToast";
import CategoryItem from "@/features/categories/components/CategoryItem";
import { useCategories } from "@/features/categories/hooks/useCategories";
import { useDeleteCategory } from "@/features/categories/hooks/useDeleteCategory";
import type { Category } from "@/features/categories/schema";
import { useTaskFilterStore } from "@/features/tasks/store";
import { CircleArrowLeft } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";

export default function CategoriesPage() {
    const { data: categories, isPending, error } = useCategories();
    const {
        mutate: deleteCategory,
        isPending: isDeleting,
        error: deleteError,
        reset: resetDelete
    } = useDeleteCategory();
    const { toast } = useToast();

    const setCategoryFilter = useTaskFilterStore((state) => state.setCategory);
    const categoryFilter = useTaskFilterStore((state) => state.category);

    const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(null);

    if (isPending) return <LoadingState />
    if (error) return <ErrorState message={error.message} />

    return (
        <section className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2 self-start text-sm text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400">
                <CircleArrowLeft aria-hidden="true" className="size-4" />
                Kembali ke daftar
            </Link>

            <h1 className="text-2xl font-bold text-blue-600 sm:text-3xl dark:text-blue-400">Kategori</h1>

            {deleteError && (
                <p role="alert" className="text-sm text-red-600 dark:text-red-400">{deleteError.message}</p>
            )}

            {categories.length === 0 ? (
                <EmptyState message="Belum ada kategori. Buat dari form tambah tugas." />
            ) : (
                <ul className="space-y-2">
                    {categories.map((category) => (
                        <li key={category.id}>
                            <CategoryItem
                                category={category}
                                onDelete={(item) => {
                                    resetDelete();
                                    setCategoryToDelete(item);
                                }}
                            />
                        </li>
                    ))}
                </ul>
            )}

            <ConfirmDialog
                open={categoryToDelete !== null}
                title="Hapus kategori?"
                description={`"${categoryToDelete?.name ?? ""}" akan dihapus. Tugas di dalamnya tidak ikut terhapus, hanya kehilangan kategorinya.`}
                isPending={isDeleting}
                onCancel={() => setCategoryToDelete(null)}
                onConfirm={() => {
                    if (!categoryToDelete) return;

                    deleteCategory(
                        categoryToDelete.id,
                        {
                            onSuccess: () => {
                                // kalau filter sedang memilih kategori ini, kembalikan ke "semua"
                                if (categoryFilter === categoryToDelete.id) setCategoryFilter("all");
                                toast(`Kategori "${categoryToDelete.name}" dihapus`);
                                setCategoryToDelete(null);
                            },
                        },
                    );
                }}
            />
        </section>
    );

}
import { useCategories } from "@/features/categories/hooks/useCategories";

export default function CategoryBadge({ categoryId }: { categoryId: number | null }) {
    const { data: categories = [] } = useCategories();

    if (categoryId === null) return null;

    const category = categories.find((item) => item.id === categoryId);
    if (!category) return null;

    return (
        <span className="rounded-full bg-gray-100 px-2 text-xs text-gray-600 sm:text-sm dark:bg-gray-800 dark:text-gray-300">
            {category.name}
        </span>
    )
}
import type { ComboboxOption } from "@/components/ui/Combobox";
import Combobox from "@/components/ui/Combobox";
import { useCategories } from "@/features/categories/hooks/useCategories";
import type { CategoryFilter } from "@/features/tasks/store"

type CategoryFilterComboboxProps = {
    value: CategoryFilter,
    onChange: (value: CategoryFilter) => void
};

export default function CategoryFilterCombobox({ value, onChange }: CategoryFilterComboboxProps) {
    const { data: categories = [] } = useCategories();

    const options: ComboboxOption[] = [
        { value: "all", label: "Semua kategori" },
        { value: "none", label: "Tanpa kategori" },
        ...categories.map((category) => ({ value: String(category.id), label: category.name }))
    ];

    return (
        <Combobox
            id="filter-kategori"
            aria-label="Filter kategori"
            aria-invalid={false}
            aria-describedby={undefined}
            options={options}
            value={String(value)}
            onChange={(next) => onChange(next === "all" || next === "none" ? next : Number(next))}
            placeholder="Cari kategori..."
        />
    );
}
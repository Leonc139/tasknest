import Combobox, { type ComboboxOption } from "@/components/ui/Combobox";
import { useCategories } from "@/features/categories/hooks/useCategories";

type CategoryFieldProps = {
    id: string;
    "aria-invalid": boolean;
    "aria-describedby": string | undefined;
    value: number | null;
    newName: string;
    onSelect: (categoryId: number | null) => void;
    onCreateName: (name: string) => void;
}

export default function CategoryField({ value, newName, onSelect, onCreateName, ...fieldProps }: CategoryFieldProps) {
    const { data: categories = [] } = useCategories();

    // Combobox memakai teks; "" berarti tanpa kategori
    const options: ComboboxOption[] = [
        { value: "", label: "Tanpa kategori" },
        ...categories.map((category) => ({ value: String(category.id), label: category.name })),
    ];

    return (
        <Combobox
            {...fieldProps}
            options={options}
            value={value === null ? "" : String(value)}
            onChange={(next) => onSelect(next === "" ? null : Number(next))}
            draftLabel={newName !== "" ? newName : undefined}
            placeholder="Pilih atau ketik kategori..."
            onCreate={onCreateName}
        />
    );
}
import Button from "@/components/ui/button/Button";
import Input from "@/components/ui/Input";
import { useToast } from "@/components/ui/toast/useToast";
import { useUpdateCategory } from "@/features/categories/hooks/useUpdateCategory";
import type { Category } from "@/features/categories/schema"
import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";

type CategoryItemProps = {
    category: Category;
    onDelete: (category: Category) => void;
}

export default function CategoryItem({ category, onDelete }: CategoryItemProps) {
    const { mutate: updateCategory, isPending, error, reset } = useUpdateCategory();
    const { toast } = useToast();

    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState(category.name);

    const startEdit = () => {
        setName(category.name);
        reset();
        setIsEditing(true);
    };

    const cancelEdit = () => {
        setIsEditing(false);
        setName(category.name);
        reset();
    };

    const handleSave = () => {
        updateCategory(
            { id: category.id, data: { name } },
            {
                onSuccess: () => {
                    toast("Kategori diperbarui");
                    setIsEditing(false);
                },
            }
        )
    };

    return (
        <div>
            <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                {isEditing ? (
                    <>
                        <Input
                            aria-label={`Nama kategori ${category.name}`}
                            value={name}
                            maxLength={30}
                            autoFocus
                            onChange={(event) => setName(event.target.value)}
                            onKeyDown={(event) => {
                                if (event.key === "Enter") handleSave();
                                if (event.key === "Escape") cancelEdit();
                            }}
                        />
                        <Button onClick={handleSave} disabled={isPending} className="shrink-0">
                            {isPending ? "..." : "Simpan"}
                        </Button>
                        <Button variant="secondary" onClick={cancelEdit} className="shrink-0">
                            Batal
                        </Button>
                    </>
                ) : (
                    <>
                        <span className="min-w-0 flex-1 wrap-anywhere">{category.name}</span>
                        <button
                            type="button"
                            aria-label={`Ubah kategori ${category.name}`}
                            onClick={startEdit}
                            className="cursor-pointer rounded-md p-2 text-gray-400 hover:bg-gray-100 hover:text-blue-600 dark:text-gray-500 dark:hover:bg-gray-800 dark:hover:text-blue-400"
                        >
                            <Pencil aria-hidden="true" className="size-4" />
                        </button>
                        <button
                            type="button"
                            aria-label={`Hapus kategori ${category.name}`}
                            onClick={() => onDelete(category)}
                            className="cursor-pointer rounded-md p-2 text-gray-400 hover:bg-red-50 hover:text-red-600 dark:text-gray-500 dark:hover:bg-red-950 dark:hover:text-red-400"
                        >
                            <Trash2 aria-hidden="true" className="size-4" />
                        </button>
                    </>
                )}
            </div>

            {error && <p role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">{error.message}</p>}
        </div>
    );
}
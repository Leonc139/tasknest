import Button from "@/components/ui/button/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import { useCategories } from "@/features/categories/hooks/useCategories"
import { useCreateCategory } from "@/features/categories/hooks/useCreateCategory";
import { useState } from "react";

type CategoryFieldProps = {
    id: string,
    "aria-invalid": boolean;
    "aria-describedby": string | undefined;
    value: number | null,
    onChange: (value: number | null) => void,
}

export default function CategoryField({ value, onChange, ...fieldProps }: CategoryFieldProps) {
    const { data: categories = [] } = useCategories();
    const { mutate: createCategory, isPending, error, reset } = useCreateCategory();

    const [isAdding, setIsAdding] = useState(false);
    const [name, setName] = useState("");

    const closeAdd = () => {
        setIsAdding(false);
        setName("");
        reset();
    };

    const handleSave = () => {
        createCategory(
            { name },
            {
                onSuccess: (category) => {
                    /* 1) pilih kategori baru */
                    onChange(category.id);

                    /* 2) tutup kolom ketik */
                    closeAdd();
                }
            }
        )
    }

    return (
        <div className="flex flex-col gap-2">
            {/* Baris 1: Select + tombol "+ Baru" */}
            <div className="flex gap-2">
                <Select
                    {...fieldProps}
                    value={value ?? ""}
                    onChange={(event) =>
                        onChange(event.target.value === "" ? null : Number(event.target.value))
                    }
                >
                    <option value="">Tanpa kategori</option>
                    {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    ))}
                </Select>

                {!isAdding && (
                    <Button variant="secondary" onClick={() => setIsAdding(true)} className="shrink-0">
                        + Baru
                    </Button>
                )}
            </div>

            {/* Baris 2: hanya tampil saat menambah */}
            {isAdding && (
                <div className="flex gap-2">
                    <Input
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Nama kategori baru..."
                        maxLength={30}
                        onKeyDown={(event) => {
                            if (event.key === "Enter") {
                                event.preventDefault();
                                handleSave();
                            }
                        }}
                    />
                    <Button onClick={handleSave} disabled={isPending} className="shrink-0">
                        {isPending ? "..." : "Simpan"}
                    </Button>
                    <Button variant="secondary" onClick={closeAdd} className="shrink-0">
                        Batal
                    </Button>
                </div>
            )}

            {error && <p role="alert" className="text-sm text-red-600">{error.message}</p>}
        </div>
    )
}
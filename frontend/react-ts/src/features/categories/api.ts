import { categorySchema, type Category, type CategoryFormValues } from "@/features/categories/schema";
import { errorMessage, request } from "@/lib/request";
import * as z from "zod";

const categoriesSchema = z.array(categorySchema);

const CATEGORIES_URL = `${import.meta.env.VITE_API_URL}/categories`;

export async function fetchCategories(): Promise<Category[]> {
    const response = await request(CATEGORIES_URL);
    if (!response.ok) throw new Error(await errorMessage(response, "Gagal memuat kategori"));

    const data = await response.json();
    return categoriesSchema.parse(data);
}

export async function createCategory(input: CategoryFormValues): Promise<Category> {
    const response = await request(CATEGORIES_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(input),
    });

    if (!response.ok) throw new Error(await errorMessage(response, "Gagal membuat kategori baru"));

    const data = await response.json();

    return categorySchema.parse(data);
}

export async function deleteCategory(id: number): Promise<void> {
    const response = await request(`${CATEGORIES_URL}/${id}`, {
        method: 'DELETE',
    });

    if (!response.ok) throw new Error(await errorMessage(response, "Gagal menghapus kategori"));
}

export async function updateCategory(id: number, data: CategoryFormValues): Promise<Category> {
    const response = await request(`${CATEGORIES_URL}/${id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });

    if (!response.ok) throw new Error(await errorMessage(response, "Gagal mengubah kategori"));

    const updatedCategory = await response.json();

    return categorySchema.parse(updatedCategory);
}
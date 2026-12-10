import db from "../db";
import { Category, categorySchema } from "../schema";

function toCategory(row: Record<string, unknown>): Category {
    return categorySchema.parse({
        id: row.id,
        name: row.name,
    })
}

export async function listCategories(userId: number): Promise<Category[]> {
    const result = await db.execute({
        sql: "SELECT * FROM categories WHERE user_id = ? ORDER BY name COLLATE NOCASE",
        args: [userId],
    });

    return result.rows.map(toCategory);
}

export async function createCategory(userId: number, name: string): Promise<Category> {
    await db.execute({
        sql: "INSERT OR IGNORE INTO categories (user_id, name) VALUES (?, ?)",
        args: [userId, name],
    });

    const result = await db.execute({
        sql: "SELECT * FROM categories WHERE user_id = ? AND name = ? COLLATE NOCASE",
        args: [userId, name],
    });

    const row = result.rows[0];
    if (!row) throw new Error("Kategori gagal dibuat");

    return toCategory(row);
}

export async function categoryBelongsToUser(id: number, userId: number): Promise<boolean> {
    const result = await db.execute({
        sql: "SELECT id FROM categories WHERE id = ? AND user_id = ?",
        args: [id, userId]
    });

    return result.rows.length > 0;
}

// 1) Ubah nama. Mengembalikan kategori baru, atau undefined kalau bukan miliknya.
export async function updateCategory(id: number, userId: number, name: string): Promise<Category | undefined> {
    await db.execute({
        sql: "UPDATE categories SET name = ? WHERE id = ? AND user_id = ?",
        args: [name, id, userId],
    });

    const result = await db.execute({
        sql: "SELECT * FROM categories WHERE id = ? AND user_id = ?",
        args: [id, userId],
    });

    const row = result.rows[0];
    return row ? toCategory(row) : undefined;
}

// 2) Apakah nama ini sudah dipakai kategori LAIN milik pengguna ini?
export async function categoryNameTaken(userId: number, name: string, exceptId: number): Promise<boolean> {
    const result = await db.execute({
        sql: "SELECT id FROM categories WHERE user_id = ? AND name = ? COLLATE NOCASE AND id != ?",
        args: [userId, name, exceptId],
    });

    return result.rows.length > 0;
}

// 3) Hapus kategori, dan kosongkan category_id pada tugas pengguna ini.
export async function deleteCategory(id: number, userId: number): Promise<boolean> {
    const results = await db.batch([
        {
            sql: "UPDATE tasks SET category_id = NULL WHERE category_id = ? AND user_id = ?",
            args: [id, userId]
        },
        {
            sql: "DELETE FROM categories WHERE id = ? AND user_id = ?",
            args: [id, userId]
        },
    ], "write");

    return (results[1]?.rowsAffected ?? 0) > 0;
}
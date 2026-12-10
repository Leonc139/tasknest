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
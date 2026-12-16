import db from "../db";
import { Subtask, subtaskSchema } from "../schema";

function toSubtask(row: Record<string, unknown>): Subtask {
    return subtaskSchema.parse({
        id: row.id,
        taskId: row.task_id,
        title: row.title,
        completed: row.completed === 1,
    })
}

export async function listSubtasks(taskId: number, userId: number): Promise<Subtask[]> {
    const result = await db.execute({
        sql: "SELECT * FROM subtasks WHERE task_id = ? AND user_id = ? ORDER BY id",
        args: [taskId, userId],
    });

    return result.rows.map(toSubtask);
}

export async function insertSubtask(taskId: number, userId: number, title: string): Promise<Subtask> {
    const result = await db.execute({
        sql: "INSERT INTO subtasks (task_id, user_id, title) VALUES (?, ?, ?)",
        args: [taskId, userId, title],
    });

    return { id: Number(result.lastInsertRowid), taskId, title, completed: false }
}

export async function updateSubtask(id: number, userId: number, data: { title?: string, completed?: boolean }): Promise<Subtask | undefined> {
    const result = await db.execute({
        sql: "SELECT * FROM subtasks WHERE id = ? AND user_id = ?",
        args: [id, userId],
    });
    const row = result.rows[0];
    if (!row) return undefined;

    const current = toSubtask(row);
    const updated: Subtask = { ...current, ...data }

    await db.execute({
        sql: "UPDATE subtasks SET title = ?, completed = ? WHERE id = ? AND user_id = ?",
        args: [updated.title, updated.completed ? 1 : 0, id, userId]
    });

    return updated;
}

export async function removeSubtask(id: number, userId: number): Promise<boolean> {
    const result = await db.execute({
        sql: "DELETE FROM subtasks WHERE id = ? AND user_id = ?",
        args: [id, userId]
    });

    // rowsAffected: jumlah baris yang berubah akibat perintah
    return result.rowsAffected > 0
}

import { CreateTaskInput, Task, taskSchema } from "../schema";
import * as z from "zod";
import db from "../db";

// FROM DB
export async function listTasks(userId: number): Promise<Task[]> {
    const result = await db.execute({
        sql: "SELECT * FROM tasks WHERE user_id = ?",
        args: [userId],
    });

    const tasks = result.rows.map((row) => ({ ...row, completed: row.completed === 1 }));
    return z.array(taskSchema).parse(tasks)
}

export async function insertTask(data: CreateTaskInput, userId: number): Promise<Task> {
    const result = await db.execute({
        sql: "INSERT INTO tasks (user_id, title, completed, priority) VALUES (?, ?, ?, ?)",
        args: [userId, data.title, data.completed ? 1 : 0, data.priority],
    });

    return { id: Number(result.lastInsertRowid), ...data }
}

export async function updateTask(id: number, data: Partial<CreateTaskInput>, userId: number): Promise<Task | undefined> {
    const result = await db.execute({
        sql: "SELECT * FROM tasks WHERE id = ? AND user_id = ?",
        args: [id, userId],
    });
    const row = result.rows[0];
    if (!row) return undefined;

    const current = taskSchema.parse({ ...row, completed: row.completed === 1 });
    const updated: Task = { ...current, ...data };

    await db.execute({
        sql: "UPDATE tasks SET title = ?, completed = ?, priority = ? WHERE id = ? AND user_id = ?",
        args: [updated.title, updated.completed ? 1 : 0, updated.priority, id, userId],
    });

    return updated
}

export async function removeTask(id: number, userId: number): Promise<boolean> {
    const result = await db.execute({
        sql: "DELETE FROM tasks WHERE id = ? AND user_id = ?",
        args: [id, userId],
    });

    return result.rowsAffected > 0;

}
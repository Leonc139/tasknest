import { CreateTaskInput, Task, taskSchema } from "../schema";
import * as z from "zod";
import db from "../db";

// FROM DB
export function listTasks(userId: number): Task[] {
    const rows = db.prepare("SELECT * FROM tasks WHERE user_id = ?").all(userId);
    const tasks = rows.map((row) => ({ ...row, completed: row.completed === 1 }));
    return z.array(taskSchema).parse(tasks)
}

export function insertTask(data: CreateTaskInput, userId: number): Task {
    const result = db
        .prepare("INSERT INTO tasks (user_id, title, completed, priority) VALUES (?, ?, ?, ?)")
        .run(userId, data.title, data.completed ? 1 : 0, data.priority);

    return { id: Number(result.lastInsertRowid), ...data }
}

export function updateTask(id: number, data: Partial<CreateTaskInput>, userId: number): Task | undefined {
    const row = db.prepare("SELECT * FROM tasks WHERE id = ? AND user_id = ?").get(id, userId);
    if (!row) return undefined;

    const current = taskSchema.parse({ ...row, completed: row.completed === 1 });
    const updated: Task = { ...current, ...data };

    db.prepare("UPDATE tasks SET title = ?, completed = ?, priority = ? WHERE id = ? AND user_id = ?")
        .run(updated.title, updated.completed ? 1 : 0, updated.priority, id, userId)

    return updated
}

export function removeTask(id: number, userId: number): boolean {
    const result = db.prepare("DELETE FROM tasks WHERE id = ? AND user_id = ?").run(id, userId);

    return result.changes > 0
}
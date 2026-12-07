import { CreateTaskInput, Task, taskSchema } from "../schema";
import * as z from "zod";
import db from "../db";

// FROM DB
export function listTasks(): Task[] {
    const rows = db.prepare("SELECT * FROM tasks").all();
    const tasks = rows.map((row) => ({ ...row, completed: row.completed === 1 }));
    return z.array(taskSchema).parse(tasks)
}

export function insertTask(data: CreateTaskInput): Task {
    const result = db
        .prepare("INSERT INTO tasks (title, completed, priority) VALUES (?, ?, ?)")
        .run(data.title, data.completed ? 1 : 0, data.priority);

    return { id: Number(result.lastInsertRowid), ...data }
}

export function updateTask(id: number, data: Partial<CreateTaskInput>): Task | undefined {
    const row = db.prepare("SELECT * FROM tasks WHERE id = ?").get(id);
    if (!row) return undefined;

    const current = taskSchema.parse({ ...row, completed: row.completed === 1 });
    const updated: Task = { ...current, ...data };

    db.prepare("UPDATE tasks SET title = ?, completed = ?, priority = ? WHERE id = ?")
        .run(updated.title, updated.completed ? 1 : 0, updated.priority, id)

    return updated
}

export function removeTask(id: number): boolean {
    const result = db.prepare("DELETE FROM tasks WHERE id = ?").run(id);

    return result.changes > 0
}
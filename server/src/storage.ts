import { readFile, writeFile } from "node:fs/promises";
import { CreateTaskInput, Task, taskSchema } from "./schema";
import * as z from "zod";
import db from "./db";

const DATA_FILE = 'tasks.json';

const initialTasks: Task[] = [
    { id: 1, title: "Belajar TypeScript", completed: true, priority: "high" },
    { id: 2, title: "Pasang Tailwind", completed: true, priority: "medium" },
    { id: 3, title: "Belajar Zod", completed: false, priority: "low" },
];

export async function loadTasks(): Promise<Task[]> {
    let text: string;
    try {
        text = await readFile(DATA_FILE, "utf-8");
    } catch {
        return initialTasks;
    }

    return z.array(taskSchema).parse(JSON.parse(text));
}

export async function saveTasks(tasks: Task[]): Promise<void> {
    await writeFile(DATA_FILE, JSON.stringify(tasks, null, 2));
}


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
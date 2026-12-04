import { readFile, writeFile } from "node:fs/promises";
import { Task, taskSchema } from "./schema";
import * as z from "zod";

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
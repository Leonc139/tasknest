import { taskSchema, type CreateTaskInput, type Task, type TaskInput } from "@/features/tasks/schema";
import { errorMessage, request } from "@/lib/request";
import * as z from "zod";

const tasksSchema = z.array(taskSchema)

const TASKS_URL = `${import.meta.env.VITE_API_URL}/tasks`

export async function fetchTasks(): Promise<Task[]> {
    const response = await request(TASKS_URL);
    if (!response.ok) throw new Error(await errorMessage(response, "Gagal memuat tugas"));

    const data = await response.json();
    return tasksSchema.parse(data);
}

export async function createTask(input: CreateTaskInput): Promise<Task> {
    const response = await request(TASKS_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(input),
    });

    if (!response.ok) throw new Error(await errorMessage(response, "Gagal membuat tugas baru"));

    const data = await response.json();

    return taskSchema.parse(data);
}

export async function toggleTask(id: number, completed: boolean): Promise<Task> {
    const response = await request(`${TASKS_URL}/${id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ completed }),
    });

    if (!response.ok) throw new Error(await errorMessage(response, "Gagal mengubah status tugas"));

    const data = await response.json();

    return taskSchema.parse(data);
}

export async function deleteTask(id: number): Promise<void> {
    const response = await request(`${TASKS_URL}/${id}`, {
        method: 'DELETE',
    });

    if (!response.ok) throw new Error(await errorMessage(response, "Gagal menghapus tugas"));
}

export async function updateTask(id: number, data: TaskInput): Promise<Task> {
    const response = await request(`${TASKS_URL}/${id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });

    if (!response.ok) throw new Error(await errorMessage(response, "Gagal mengubah tugas"));

    const updatedTask = await response.json();

    return taskSchema.parse(updatedTask);
}

export async function deleteCompletedTasks(): Promise<number> {
    const response = await request(`${TASKS_URL}/completed`, {
        method: 'DELETE',
    });

    if (!response.ok) throw new Error(await errorMessage(response, "Gagal menghapus tugas selesai"));

    const data = await response.json();

    return z.object({ deleted: z.number() }).parse(data).deleted
}
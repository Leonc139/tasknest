import { taskSchema, type CreateTaskInput, type Task, type UpdateTaskInput } from "@/features/tasks/schema";
import * as z from "zod";

const tasksSchema = z.array(taskSchema)

const TASKS_URL = `${import.meta.env.VITE_API_URL}/tasks`

const request = async (url: string, options?: RequestInit): Promise<Response> => {
    try {
        return await fetch(url, options);
    } catch {
        throw new Error("Tidak dapat terhubung ke server");

    }
}

export async function fetchTasks(): Promise<Task[]> {
    const response = await request(TASKS_URL);
    if (!response.ok) throw new Error(`Gagal memuat tugas (status ${response.status})`);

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

    if (!response.ok) {
        throw new Error(`Gagal membuat tugas baru (status ${response.status})`);
    }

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

    if (!response.ok) {
        throw new Error(`Gagal mengubah status tugas (status ${response.status})`);
    }

    const data = await response.json();

    return taskSchema.parse(data);
}

export async function deleteTask(id: number): Promise<void> {
    const response = await request(`${TASKS_URL}/${id}`, {
        method: 'DELETE',
    });

    if (!response.ok) {
        throw new Error(`Gagal menghapus tugas (status ${response.status})`);
    }
}

export async function updateTask(id: number, data: UpdateTaskInput): Promise<Task> {
    const response = await request(`${TASKS_URL}/${id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        throw new Error(`Gagal mengubah task (status ${response.status})`);
    }

    const updatedTask = await response.json();

    return taskSchema.parse(updatedTask);
}
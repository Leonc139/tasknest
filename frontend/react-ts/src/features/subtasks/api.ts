import { subtaskSchema, subtasksSchema, type Subtask } from "@/features/subtasks/schema";
import { errorMessage, request } from "@/lib/request";

const TASKS_URL = `${import.meta.env.VITE_API_URL}/tasks`
const SUBTASKS_URL = `${import.meta.env.VITE_API_URL}/subtasks`

export async function fetchSubtasks(taskId: number): Promise<Subtask[]> {
    const response = await request(`${TASKS_URL}/${taskId}/subtasks`)
    if (!response.ok) throw new Error(await errorMessage(response, "Gagal memuat subtugas"))

    const data = await response.json()
    return subtasksSchema.parse(data)
}

export async function createSubtask({ taskId, title }: { taskId: number, title: string }): Promise<Subtask> {
    const response = await request(`${TASKS_URL}/${taskId}/subtasks`, {
        method: "POST",
        headers: {
            'Content-type': 'application/json'
        },
        body: JSON.stringify({ title })
    })

    if (!response.ok) throw new Error(await errorMessage(response, "Gagal membuat subtugas baru"))

    const data = await response.json()
    return subtaskSchema.parse(data)
}

export async function toggleSubtask(id: number, completed: boolean): Promise<Subtask> {
    const response = await request(`${SUBTASKS_URL}/${id}`, {
        method: "PATCH",
        headers: {
            'Content-type': 'application/json'
        },
        body: JSON.stringify({ completed })
    })

    if (!response.ok) throw new Error(await errorMessage(response, "Gagal mengubah status subtugas"))

    const data = await response.json()
    return subtaskSchema.parse(data)
}

export async function deleteSubtask(id: number): Promise<void> {
    const response = await request(`${SUBTASKS_URL}/${id}`, {
        method: "DELETE",
    })

    if (!response.ok) throw new Error(await errorMessage(response, "Gagal menghapus subtugas"))
}
import * as z from "zod"

export const subtaskSchema = z.object({
    id: z.number(),
    taskId: z.number(),
    title: z.string().min(1),
    completed: z.boolean()
})

export const subtasksSchema = z.array(subtaskSchema)

export type Subtask = z.infer<typeof subtaskSchema>

export const subtaskFormSchema = z.object({
    title: z.string().trim().min(1, "Langkah tidak boleh kosong").max(100, "Maksimal 100 karakter")
})

export type SubtaskFormValues = z.infer<typeof subtaskFormSchema>

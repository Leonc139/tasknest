import * as z from "zod"

export const taskSchema = z.object({
    id: z.number(),
    title: z.string().min(1),
    completed: z.boolean(),
    priority: z.enum(["low", 'medium', "high"]),

    // regex: harus berbentuk 4 angka, strip, 2 angka, strip, 2 angka dan boleh null
    dueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Format tanggal tidak valid").nullable(),
    description: z.string().max(500, "Maksimal 500 karakter").nullable()
});

export const registerSchema = z.object({
    username: z.string().min(3),
    email: z.email(),
    password: z.string().min(8)
})

export const loginSchema = z.object({
    email: z.email(),
    password: z.string().min(1)
})

export const createTaskSchema = taskSchema.omit({ id: true })

export type Task = z.infer<typeof taskSchema>
export type CreateTaskInput = z.infer<typeof createTaskSchema>
export type RegisterInput = z.infer<typeof registerSchema>
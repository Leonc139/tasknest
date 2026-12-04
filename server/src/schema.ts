import * as z from "zod"

export const taskSchema = z.object({
    id: z.number(),
    title: z.string().min(1),
    completed: z.boolean(),
    priority: z.enum(["low", 'medium', "high"])
});

export const createTaskSchema = taskSchema.omit({ id: true })

export type Task = z.infer<typeof taskSchema>
export type CreateTaskInput = z.infer<typeof createTaskSchema>
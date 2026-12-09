import * as z from "zod";

const dueDateSchema = z.union([
    z.literal("").transform(() => null),
    z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Format tanggal tidak valid"),
]).nullable();

export const taskSchema = z.object({
    id: z.number(),
    title: z.string().min(1),
    completed: z.boolean(),
    priority: z.enum(["low", "medium", "high"]),
    dueDate: dueDateSchema
});

export const createTaskSchema = taskSchema.omit({ id: true }) //Omit = buang
export const updateTaskSchema = createTaskSchema.pick({ title: true, priority: true, dueDate: true }) //pick = yang dipilih

export type Task = z.infer<typeof taskSchema>;
export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
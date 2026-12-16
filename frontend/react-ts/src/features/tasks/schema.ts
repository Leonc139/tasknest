import * as z from "zod";

const dueDateSchema = z.union([
    z.literal("").transform(() => null),
    z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Format tanggal tidak valid"),
]).nullable();

const descriptionSchema = z.union([
    z.literal("").transform(() => null),
    z.string().max(500, "Maksimal 500 karakter"),
]).nullable();

export const taskSchema = z.object({
    id: z.number(),
    title: z.string().min(1),
    completed: z.boolean(),
    priority: z.enum(["low", "medium", "high"]),
    dueDate: dueDateSchema,
    description: descriptionSchema,
    categoryId: z.number().int().nullable(),
    subtaskCount: z.number().optional(),
    subtaskDone: z.number().optional()
});

export const taskFormSchema = taskSchema
    .pick({
        title: true,
        priority: true,
        dueDate: true,
        description: true,
        categoryId: true
    })
    .extend({ newCategoryName: z.string().trim().max(30, "Maksimal 30 karakter") });

export type Task = z.infer<typeof taskSchema>;
export type TaskFormValues = z.infer<typeof taskFormSchema>;
export type TaskInput = Omit<TaskFormValues, "newCategoryName">;
export type CreateTaskInput = Omit<Task, "id">;
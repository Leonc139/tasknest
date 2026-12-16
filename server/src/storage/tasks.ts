import { CreateTaskInput, Task, taskSchema, TaskWithProgress } from "../schema";
import db from "../db";

function toTask(row: Record<string, unknown>): Task {
    return taskSchema.parse({
        id: row.id,
        title: row.title,
        completed: row.completed === 1,
        priority: row.priority,
        dueDate: row.due_date,
        description: row.description,
        categoryId: row.category_id
    })
}

// FROM DB
export async function listTasks(userId: number): Promise<TaskWithProgress[]> {
    const result = await db.execute({
        sql: `SELECT tasks.*,
                    (SELECT COUNT(*) FROM subtasks WHERE subtasks.task_id = tasks.id) AS subtask_count,
                    (SELECT COUNT(*) FROM subtasks WHERE subtasks.task_id = tasks.id AND subtasks.completed = 1) AS subtask_done
                FROM tasks WHERE user_id = ?`,
        args: [userId],
    });

    return result.rows.map((row) => ({
        ...toTask(row),
        subtaskCount: Number(row.subtask_count),
        subtaskDone: Number(row.subtask_done),
    }));
}

export async function insertTask(data: CreateTaskInput, userId: number): Promise<Task> {
    const result = await db.execute({
        sql: "INSERT INTO tasks (user_id, title, completed, priority, due_date, description, category_id) VALUES (?, ?, ?, ?, ?, ?, ?)",
        args: [userId, data.title, data.completed ? 1 : 0, data.priority, data.dueDate, data.description, data.categoryId],
    });

    return { id: Number(result.lastInsertRowid), ...data }
}

export async function updateTask(id: number, data: Partial<CreateTaskInput>, userId: number): Promise<Task | undefined> {
    const result = await db.execute({
        sql: "SELECT * FROM tasks WHERE id = ? AND user_id = ?",
        args: [id, userId],
    });
    const row = result.rows[0];
    if (!row) return undefined;

    const current = toTask(row)
    const updated: Task = { ...current, ...data };

    await db.execute({
        sql: "UPDATE tasks SET title = ?, completed = ?, priority = ?, due_date = ?, description = ?, category_id = ? WHERE id = ? AND user_id = ?",
        args: [updated.title, updated.completed ? 1 : 0, updated.priority, updated.dueDate, updated.description, updated.categoryId, id, userId],
    });

    return updated
}

export async function removeTask(id: number, userId: number): Promise<boolean> {
    const result = await db.batch([
        {
            sql: "DELETE FROM subtasks WHERE task_id = ? AND user_id = ?",
            args: [id, userId],
        },
        {
            sql: "DELETE FROM tasks WHERE id = ? AND user_id = ?",
            args: [id, userId],
        },
    ], "write");

    return result[1].rowsAffected > 0;

}

export async function removeCompletedTasks(userId: number): Promise<number> {
    const result = await db.batch([
        {
            // subtugas dulu, selagi tugas selesainya masih ada untuk dicari
            sql: "DELETE FROM subtasks WHERE user_id = ? AND task_id IN (SELECT id FROM tasks WHERE completed = 1 AND user_id = ?)",
            args: [userId, userId],
        },
        {
            sql: "DELETE FROM tasks WHERE completed = 1 AND user_id = ?",
            args: [userId],
        },
    ], "write");

    return result[1].rowsAffected;
}

export async function taskBelongsToUser(id: number, userId: number): Promise<boolean> {
    const result = await db.execute({
        sql: "SELECT id FROM tasks WHERE id = ? AND user_id = ?",
        args: [id, userId]
    });

    // kembalikan true kalau ada barisnya
    return result.rows.length > 0;
}
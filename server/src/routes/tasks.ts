import { Router } from "express";
import { createSubtaskSchema, createTaskSchema } from "../schema";
import { insertTask, listTasks, removeCompletedTasks, removeTask, taskBelongsToUser, updateTask } from "../storage/tasks";
import { categoryBelongsToUser } from "../storage/categories";
import { insertSubtask, listSubtasks } from "../storage/subtasks";
import { parseId } from "../lib/parseId";

// kategori kosong (null atau tidak dikirim) selalu sah; kalau ada isinya, harus milik pengguna ini
async function isCategoryAllowed(categoryId: number | null | undefined, userId: number): Promise<boolean> {
    if (categoryId == null) return true;
    return categoryBelongsToUser(categoryId, userId);
}

export default function createTasksRouter() {
    const router = Router();

    router.get("/", async (_req, res) => {
        res.json(await listTasks(res.locals.userId))
    });

    router.post("/", async (req, res) => {
        const result = createTaskSchema.safeParse(req.body);

        if (!result.success) {
            res.status(400).json({ message: "Data tidak valid" })
            return;
        }

        const categoryId = result.data.categoryId;
        if (!(await isCategoryAllowed(categoryId, res.locals.userId))) {
            res.status(400).json({ message: "Kategori tidak valid" })
            return;
        }

        const newTask = await insertTask(result.data, res.locals.userId);

        res.status(201).json(newTask)
    });

    router.delete("/completed", async (_req, res) => {
        const deleted = await removeCompletedTasks(res.locals.userId);

        res.json({ deleted })
    });

    router.delete("/:id", async (req, res) => {
        const taskId = parseId(req.params.id);

        if (taskId === undefined) {
            res.status(404).json({ message: "Data tidak ditemukan" })
            return;
        }

        const removed = await removeTask(taskId, res.locals.userId);

        if (!removed) {
            res.status(404).json({ message: "Data tidak ditemukan" })
            return;
        }

        res.status(204).send();
    });

    router.patch("/:id", async (req, res) => {
        const taskId = parseId(req.params.id);

        if (taskId === undefined) {
            res.status(404).json({ message: "Data tidak ditemukan" })
            return;
        }

        const result = createTaskSchema.partial().safeParse(req.body)
        if (!result.success) {
            res.status(400).json({ message: "Data yang diinput salah" })
            return;
        }

        const categoryId = result.data.categoryId;
        if (!(await isCategoryAllowed(categoryId, res.locals.userId))) {
            res.status(400).json({ message: "Kategori tidak valid" })
            return;
        }

        const updatedTask = await updateTask(taskId, result.data, res.locals.userId);

        if (!updatedTask) {
            res.status(404).json({ message: "Data tidak ditemukan" })
            return;
        }

        res.status(200).json(updatedTask)
    });

    router.get("/:id/subtasks", async (req, res) => {
        const taskId = parseId(req.params.id);
        const userId = res.locals.userId;

        if (taskId === undefined) {
            res.status(404).json({ message: "Data tidak ditemukan" })
            return;
        }
        if (!(await taskBelongsToUser(taskId, userId))) {
            res.status(404).json({ message: "Data tidak ditemukan" })
            return;
        }

        res.json(await listSubtasks(taskId, userId))
    })

    router.post("/:id/subtasks", async (req, res) => {
        const taskId = parseId(req.params.id);
        const userId = res.locals.userId;

        if (taskId === undefined) {
            res.status(404).json({ message: "Data tidak ditemukan" })
            return;
        }
        if (!(await taskBelongsToUser(taskId, userId))) {
            res.status(404).json({ message: "Data tidak ditemukan" })
            return;
        }

        const result = createSubtaskSchema.safeParse(req.body);
        if (!result.success) {
            res.status(400).json({ message: "Data tidak valid" })
            return;
        }

        const subtask = await insertSubtask(taskId, userId, result.data.title);

        res.status(201).json(subtask)
    })

    return router;
}

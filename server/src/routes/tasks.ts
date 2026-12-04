import { Router } from "express";
import { createTaskSchema, Task } from "../schema";
import { saveTasks } from "../storage";

export default function createTasksRouter(tasks: Task[]) {
    const router = Router();

    router.get("/", (_req, res) => {
        res.json(tasks)
    });

    router.post("/", async (req, res) => {
        const result = createTaskSchema.safeParse(req.body);

        if (!result.success) {
            res.status(400).json({ message: "Data tidak valid" })
            return;
        }

        // Cari ID
        const nextId = Math.max(0, ...tasks.map((task) => task.id)) + 1;

        // Gabung data dengan id dan data baru
        const newTask: Task = { id: nextId, ...result.data }

        tasks.push(newTask);

        await saveTasks(tasks);

        res.status(201).json(newTask)
    });

    router.delete("/:id", async (req, res) => {
        const taskId = Number(req.params.id);

        const taskIndex = tasks.findIndex((task) => task.id === taskId);

        if (taskIndex === -1) {
            res.status(404).json({ message: "Data tidak ditemukan" })
            return;
        }

        tasks.splice(taskIndex, 1);

        await saveTasks(tasks);

        res.status(204).send();
    });

    router.patch("/:id", async (req, res) => {
        const taskId = Number(req.params.id);

        const taskIndex = tasks.findIndex((task) => task.id === taskId);

        if (taskIndex === -1) {
            res.status(404).json({ message: "Data tidak ditemukan" })
            return;
        }

        const result = createTaskSchema.partial().safeParse(req.body)
        if (!result.success) {
            res.status(400).json({ message: "Data yang diinput salah" })
            return;
        }

        const updatedTask = { ...tasks[taskIndex], ...result.data };
        tasks[taskIndex] = updatedTask;

        await saveTasks(tasks);

        res.status(200).json(updatedTask)
    });

    return router
}

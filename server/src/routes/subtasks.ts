import { Router } from "express";
import { updateSubtaskSchema } from "../schema";
import { removeSubtask, updateSubtask } from "../storage/subtasks";
import { parseId } from "../lib/parseId";

export default function createSubtasksRouter() {
    const router = Router();

    router.patch("/:id", async (req, res) => {
        const id = parseId(req.params.id);
        const userId = res.locals.userId;

        if (id === undefined) {
            res.status(404).json({ message: "Data tidak ditemukan" })
            return;
        }

        const result = updateSubtaskSchema.safeParse(req.body);
        if (!result.success) {
            res.status(400).json({ message: "Data tidak valid" })
            return;
        }

        const updated = await updateSubtask(id, userId, result.data);

        if (!updated) {
            res.status(404).json({ message: "Data tidak ditemukan" })
            return;
        }

        res.json(updated)
    });

    router.delete("/:id", async (req, res) => {
        const id = parseId(req.params.id);
        const userId = res.locals.userId;

        if (id === undefined) {
            res.status(404).json({ message: "Data tidak ditemukan" })
            return;
        }

        const removed = await removeSubtask(id, userId);

        if (!removed) {
            res.status(404).json({ message: "Data tidak ditemukan" })
            return;
        }

        res.status(204).send();
    });

    return router;
}
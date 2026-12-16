import { Router } from "express";
import { categoryNameTaken, createCategory, deleteCategory, listCategories, updateCategory } from "../storage/categories";
import { createCategorySchema } from "../schema";
import { parseId } from "../lib/parseId";

export default function createCategoriesRouter() {
    const router = Router();

    router.get("/", async (_req, res) => {
        res.json(await listCategories(res.locals.userId))
    });

    router.post("/", async (req, res) => {
        const result = createCategorySchema.safeParse(req.body);

        if (!result.success) {
            const message = result.error.issues[0]?.message ?? "Data tidak valid";
            res.status(400).json({ message });
            return;
        }

        const category = await createCategory(res.locals.userId, result.data.name);

        res.status(201).json(category)
    });

    router.delete("/:id", async (req, res) => {
        const categoryId = parseId(req.params.id);

        if (categoryId === undefined) {
            res.status(404).json({ message: "Data tidak ditemukan" })
            return;
        }

        const removed = await deleteCategory(categoryId, res.locals.userId);

        if (!removed) {
            res.status(404).json({ message: "Data tidak ditemukan" })
            return;
        }

        res.status(204).send();
    });

    router.patch("/:id", async (req, res) => {
        const categoryId = parseId(req.params.id);

        if (categoryId === undefined) {
            res.status(404).json({ message: "Data tidak ditemukan" })
            return;
        }

        const result = createCategorySchema.safeParse(req.body)
        if (!result.success) {
            const message = result.error.issues[0]?.message ?? "Data tidak valid";
            res.status(400).json({ message });
            return;
        }

        // 1) nama sudah dipakai kategori LAIN milik pengguna ini?
        if (await categoryNameTaken(res.locals.userId, result.data.name, categoryId)) {
            res.status(409).json({ message: "Kategori sudah ada" });
            return;
        }

        // 2) simpan; undefined berarti kategori bukan milik pengguna ini atau tidak ada
        const category = await updateCategory(categoryId, res.locals.userId, result.data.name);
        if (!category) {
            res.status(404).json({ message: "Data tidak ditemukan" });
            return;
        }

        // 3) kirim kategori yang sudah diubah
        res.status(200).json(category);
    });

    return router;
}
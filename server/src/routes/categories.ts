import { Router } from "express";
import { createCategory, listCategories } from "../storage/categories";
import { createCategorySchema } from "../schema";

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

        const newCategories = await createCategory(res.locals.userId, result.data.name);

        res.status(201).json(newCategories)
    });

    return router;
}
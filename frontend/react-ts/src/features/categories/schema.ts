import * as z from "zod"

export const categorySchema = z.object({
    id: z.number(),
    name: z.string().trim().min(1, "Nama kategori wajib diisi").max(30, "Maksimal 30 karakter")
})

export const categoryFormSchema = categorySchema.pick({ name: true })

export type Category = z.infer<typeof categorySchema>;
export type CategoryFormValues = z.infer<typeof categoryFormSchema>;

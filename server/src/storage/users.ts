import db from "../db";
import { hashPassword } from "../lib/password";
import { RegisterInput } from "../schema";
import * as z from "zod";

export const userRowSchema = z.object({
    id: z.number(),
    username: z.string(),
    email: z.email(),
    password_hash: z.string()
})

export function userExists(email: string, username: string): boolean {
    const row = db.prepare("SELECT id FROM users WHERE email = ? OR username = ?").get(email, username);
    return !!row;
}

export function insertUser(input: RegisterInput) {
    const result = db
        .prepare("INSERT INTO users (email, username, password_hash) VALUES (?, ?, ?)")
        .run(input.email, input.username, hashPassword(input.password))

    return {
        id: Number(result.lastInsertRowid),
        username: input.username,
        email: input.email
    }
}

export function findUserByEmail(email: string) {
    const row = db.prepare("SELECT id, username, email, password_hash FROM users WHERE email = ?").get(email)
    if (!row) return undefined

    return userRowSchema.parse(row);
}
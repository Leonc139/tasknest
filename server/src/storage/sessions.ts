/*
buat kode acak → tentukan kapan kedaluwarsa → INSERT → kembalikan keduanya
*/
import crypto from "node:crypto";
import db from "../db";
import { userRowSchema } from "./users";

const SESSION_DURATION = 7 * 24 * 60 * 60 * 1000;

const sessionUserSchema = userRowSchema.omit({ password_hash: true });

export function createSession(userId: number) {
    const id = crypto.randomBytes(32).toString("hex");
    const expiresAt = Date.now() + SESSION_DURATION;

    db.prepare("INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)")
        .run(id, userId, expiresAt);

    return { id, expiresAt }
}

export function deleteSession(id: string) {
    db.prepare("DELETE FROM sessions WHERE id = ?").run(id);
}

export function findUserBySession(id: string) {
    const row = db
        .prepare(`
            SELECT users.id, users.username, users.email
            FROM sessions
            JOIN users ON users.id = sessions.user_id
            WHERE sessions.id = ? AND sessions.expires_at > ?
        `)
        .get(id, Date.now())

    if (!row) return undefined;

    return sessionUserSchema.parse(row);
}
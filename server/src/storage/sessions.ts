/*
buat kode acak → tentukan kapan kedaluwarsa → INSERT → kembalikan keduanya
*/
import crypto from "node:crypto";
import db from "../db";

const SESSION_DURATION = 7 * 24 * 60 * 60 * 1000;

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
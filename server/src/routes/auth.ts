import { Router } from "express";
import { loginSchema, registerSchema } from "../schema";
import { findUserByEmail, insertUser, userExists } from "../storage/users";
import { verifyPassword } from "../lib/password";
import { createSession, deleteSession, findUserBySession } from "../storage/sessions";

export function createAuthRouter() {
    const router = Router();

    router.post("/register", (req, res) => {
        const result = registerSchema.safeParse(req.body);

        if (!result.success) {
            res.status(400).json({ message: "Data tidak valid" })
            return;
        }

        if (userExists(result.data.email, result.data.username)) {
            res.status(409).json({ message: "Email atau username sudah dipakai" })
            return;
        }

        const newUser = insertUser(result.data);

        res.status(201).json(newUser)
    })

    router.post("/login", (req, res) => {
        const result = loginSchema.safeParse(req.body);

        if (!result.success) {
            res.status(400).json({ message: "Data tidak valid" })
            return;
        }

        const user = findUserByEmail(result.data.email);

        if (!user || !verifyPassword(result.data.password, user.password_hash)) {
            res.status(401).json({ message: "Email atau password salah" })
            return;
        }

        const session = createSession(user.id);

        res.cookie("session_id", session.id, {
            httpOnly: true,
            sameSite: "lax",
            expires: new Date(session.expiresAt)
        });

        res.status(200).json({
            id: user.id,
            username: user.username,
            email: user.email
        });
    })

    router.post("/logout", (req, res) => {
        const sessionId = req.cookies.session_id;

        if (sessionId) {
            deleteSession(sessionId);
        }

        res.clearCookie("session_id");
        res.status(204).send();
    })

    router.get("/me", (req, res) => {
        const sessionId = req.cookies.session_id;
        const user = sessionId ? findUserBySession(sessionId) : undefined;

        if (!user) {
            res.status(401).json({ message: "Belum login" })
            return;
        }

        res.status(200).json(user);
    })

    return router;
}
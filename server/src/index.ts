import express from "express"
import cors from "cors"
import createTasksRouter from "./routes/tasks";
import { createAuthRouter } from "./routes/auth";
import cookieParser from "cookie-parser";
import { requireAuth } from "./middleware/requireAuth";
import { initDb } from "./db";
import path from "node:path";

const app = express();
const PORT = Number(process.env.PORT) || 3002;
const frontendDist = path.join(__dirname, "../../frontend/react-ts/dist");

app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(cookieParser());

async function start() {
    await initDb();
    app.use("/api/tasks", requireAuth, createTasksRouter())
    app.use("/api/auth", createAuthRouter())

    app.use("/api", (req, res) => {
        res.status(404).json({ message: "Alamat tidak ditemukan" })
    })

    app.use(express.static(frontendDist))

    app.get("/{*splat}", (_req, res) => {
        res.sendFile(path.join(frontendDist, "index.html"))
    })

    app.listen(PORT, () => {
        console.log(`server jalan di http://localhost:${PORT}`)
    })
}

start();
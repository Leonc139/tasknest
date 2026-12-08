import express from "express"
import cors from "cors"
import createTasksRouter from "./routes/tasks";
import { createAuthRouter } from "./routes/auth";
import cookieParser from "cookie-parser";
import { requireAuth } from "./middleware/requireAuth";
import { initDb } from "./db";

const app = express();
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

    app.listen(3002, () => {
        console.log("server jalan di http://localhost:3002")
    })
}

start();
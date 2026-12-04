import express from "express"
import cors from "cors"
import { loadTasks } from "./storage";
import createTasksRouter from "./routes/tasks";

const app = express();
app.use(express.json());
app.use(cors())

async function start() {
    const tasks = await loadTasks();

    app.use("/tasks", createTasksRouter(tasks))

    app.listen(3002, () => {
        console.log("server jalan di http://localhost:3002")
    })
}

start();
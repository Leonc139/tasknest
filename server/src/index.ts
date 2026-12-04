import express from "express"
import cors from "cors"
import createTasksRouter from "./routes/tasks";

const app = express();
app.use(express.json());
app.use(cors())

function start() {
    app.use("/tasks", createTasksRouter())

    app.listen(3002, () => {
        console.log("server jalan di http://localhost:3002")
    })
}

start();
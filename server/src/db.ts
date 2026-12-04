import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("data.db")

db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        completed INTEGER NOT NULL DEFAULT 0,
        priority TEXT NOT null
    )
`);

export default db;
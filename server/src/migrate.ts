import db from "./db";

async function migrate() {
    // await db.execute("ALTER TABLE tasks ADD COLUMN category_id INTEGER");
    await db.execute(`CREATE TABLE IF NOT EXISTS categories (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            name TEXT NOT NULL,
            UNIQUE (user_id, name COLLATE NOCASE)
        ) `);
    console.log("migration selesai");
}

migrate();
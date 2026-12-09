import db from "./db";

async function migrate() {
    await db.execute("ALTER TABLE tasks ADD COLUMN description TEXT");
    console.log("migration selesai");
}

migrate();
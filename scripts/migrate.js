import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import { createDb } from "../src/db/client.js";
async function main() {
    const db = createDb();
    migrate(db, { migrationsFolder: "./drizzle" });
    console.log("Migrations applied");
}
main();

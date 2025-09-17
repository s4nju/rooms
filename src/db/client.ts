import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import * as schema from "./schema.js";
import { ensureDataDir, env } from "../env.js";

export function createDb() {
  ensureDataDir();

  const sqlite = new Database(env.DATABASE_URL);
  const db = drizzle(sqlite, { schema });

  return db;
}

export type DB = ReturnType<typeof createDb>;

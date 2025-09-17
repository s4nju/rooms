import { z } from "zod";
import * as fs from "node:fs";
import * as path from "node:path";
import dotenv from "dotenv";

dotenv.config();

const EnvSchema = z.object({
  GOOGLE_API_KEY: z.string().optional().default(""),
  DATABASE_URL: z.string().default(".data/rooms.sqlite"),
});

export const env = EnvSchema.parse({
  GOOGLE_API_KEY: process.env.GOOGLE_API_KEY ?? "",
  DATABASE_URL: process.env.DATABASE_URL ?? ".data/rooms.sqlite",
});

export function ensureDataDir() {
  const dirname = path.dirname(env.DATABASE_URL);

  if (dirname !== "." && !fs.existsSync(dirname)) {
    fs.mkdirSync(dirname, { recursive: true });
  }
}

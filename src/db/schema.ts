import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { createId } from "@paralleldrive/cuid2";

export const rooms = sqliteTable("rooms", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => createId()),
  title: text("title").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const tasks = sqliteTable("tasks", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => createId()),
  roomId: text("room_id")
    .notNull()
    .references(() => rooms.id, { onDelete: "cascade" }),
  phase: text("phase").notNull(),
  task: text("task").notNull(),
  order: integer("order").notNull(),
});

export const moodboardPrompts = sqliteTable("moodboard_prompts", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => createId()),
  roomId: text("room_id")
    .notNull()
    .references(() => rooms.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description").notNull(),
  order: integer("order").notNull(),
});

export const filePlaceholders = sqliteTable("file_placeholders", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => createId()),
  roomId: text("room_id")
    .notNull()
    .references(() => rooms.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  type: text("type").notNull(),
  order: integer("order").notNull(),
});

export type RoomRow = typeof rooms.$inferSelect;

import { createDb } from "../client.js";
import { RoomOutput } from "../../ai/room-generator/types.js";
import { rooms, tasks, moodboardPrompts, filePlaceholders } from "../schema.js";

export const saveRoomData = (roomResponse: RoomOutput): string => {
  const db = createDb();

  const roomId = db.transaction((tx) => {
    const createdRoomId = tx
      .insert(rooms)
      .values({ title: roomResponse.title })
      .returning({ id: rooms.id })
      .get().id;

    for (const [i, t] of roomResponse.tasks.entries()) {
      tx.insert(tasks)
        .values({
          roomId: createdRoomId,
          phase: t.phase,
          task: t.task,
          order: i,
        })
        .run();
    }

    for (const [i, p] of roomResponse.moodboard_prompts.entries()) {
      tx.insert(moodboardPrompts)
        .values({
          roomId: createdRoomId,
          title: p.title,
          description: p.description,
          order: i,
        })
        .run();
    }

    for (const [i, l] of roomResponse.file_placeholders.entries()) {
      tx.insert(filePlaceholders)
        .values({
          roomId: createdRoomId,
          title: l.title,
          type: l.type,
          order: i,
        })
        .run();
    }

    return createdRoomId;
  });

  return roomId;
};

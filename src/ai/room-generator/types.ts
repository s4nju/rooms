import { z } from "zod";

export const RoomSchema = z.object({
  title: z.string(),
  tasks: z.array(
    z.object({
      phase: z.string(),
      task: z.string(),
    })
  ),
  moodboard_prompts: z.array(
    z.object({
      description: z.string(),
      title: z.string(),
    })
  ),
  file_placeholders: z.array(
    z.object({
      title: z.string(),
      type: z.string(),
    })
  ),
});

export type RoomOutput = z.infer<typeof RoomSchema>;

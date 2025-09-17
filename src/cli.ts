#!/usr/bin/env node
import { z } from "zod";

import { roomGeneratorGraph } from "./ai/room-generator/graph.js";
import { RoomOutput } from "./ai/room-generator/types.js";
import { saveRoomData } from "./db/room/index.js";

const Args = z.object({ prompt: z.string().min(1) });

function parseArgs(argv: string[]) {
  const promptIndex = argv.findIndex((a) => a === "--prompt" || a === "-p");
  const value = promptIndex >= 0 ? argv[promptIndex + 1] : undefined;

  try {
    return Args.parse({ prompt: value ?? "" });
  } catch (e) {
    console.error('Usage: rooms --prompt "your idea"');
    process.exit(1);
  }
}

async function main() {
  const { prompt } = parseArgs(process.argv.slice(2));

  const result = await roomGeneratorGraph.invoke(prompt);

  const roomResponse: RoomOutput = JSON.parse(
    result.messages[result.messages.length - 1].content
  ).roomResponse;

  console.log("ROOM RESPONSE", roomResponse);

  let roomId: string;
  roomId = saveRoomData(roomResponse);

  if (!roomId) {
    throw new Error(`Failed to save room to database (rolled back)`);
  } else {
    console.log(
      `Room create for prompt: ${prompt} and saved to db with id: ${roomId}`
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

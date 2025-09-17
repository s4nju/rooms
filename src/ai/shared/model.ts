import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

import { env } from "../../env.js";

export type ModelProviderType = "GOOGLE";
export type ModelType = ChatGoogleGenerativeAI;

export const createModel = (
  provider: ModelProviderType,
  modelName: string
): ModelType | undefined => {
  if (provider === "GOOGLE") {
    if (!env.GOOGLE_API_KEY) {
      throw new Error("GOOGLE_API_KEY is not set");
    }

    return new ChatGoogleGenerativeAI({
      model: modelName,
      temperature: 0,
    });
  }

  return undefined;
};

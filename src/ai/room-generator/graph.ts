import {
  END,
  MessagesAnnotation,
  START,
  StateGraph,
} from "@langchain/langgraph";
import {
  AIMessage,
  HumanMessage,
  SystemMessage,
} from "@langchain/core/messages";

import { createModel, ModelProviderType, ModelType } from "../shared/model.js";
import { SYSTEM_PROMPT } from "./prompt.js";
import { RoomSchema } from "./types.js";

class RoomGenerator {
  private readonly __model: ModelType;
  private __graph: any;

  constructor(modelProvider: ModelProviderType, modelName: string) {
    this.__model = createModel(modelProvider, modelName)!;

    this.init();
  }

  private async callModel(state: typeof MessagesAnnotation.State) {
    const response = await this.__model
      .withStructuredOutput(RoomSchema)
      .invoke(state.messages);

    return {
      messages: [new AIMessage(JSON.stringify({ roomResponse: response }))],
    };
  }

  private init() {
    this.__graph = new StateGraph(MessagesAnnotation)
      .addNode("model", this.callModel.bind(this))
      .addEdge(START, "model")
      .addEdge("model", END)
      .compile();
  }

  private buildMessages(message: string) {
    return [new SystemMessage(SYSTEM_PROMPT), new HumanMessage(message)];
  }

  public async invoke(message: string) {
    return this.__graph.invoke({
      messages: this.buildMessages(message),
    });
  }

  public async stream(message: string, onToken?: (token: string) => void) {
    const messages = this.buildMessages(message);
    const stream = await this.__model.stream(messages);

    for await (const chunk of stream as any) {
      let text = "";
      const content = (chunk as any)?.content;
      if (typeof content === "string") {
        text = content;
      } else if (Array.isArray(content)) {
        text = content
          .map((part: any) =>
            typeof part === "string" ? part : part?.text ?? ""
          )
          .join("");
      }

      if (text && onToken) onToken(text);
    }
  }
}

export const roomGeneratorGraph = new RoomGenerator(
  "GOOGLE",
  "gemini-2.0-flash"
);

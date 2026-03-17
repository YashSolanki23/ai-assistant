import { streamText } from "ai";
import { createOpenAI } from "@ai-sdk/openai";


const openrouter = createOpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

export async function POST(req: Request) {
  const { messages } = await req.json(); // ← this line was missing
 console.log("messages:", JSON.stringify(messages, null, 2));
  const result = await streamText({
    model: openrouter("openrouter/free"), // ← pass a model string
    messages,
  });

  return result.toTextStreamResponse()
}
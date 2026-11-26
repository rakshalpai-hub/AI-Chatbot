
import { ChatGroq } from "@langchain/groq";
import {
  SystemMessage,
  HumanMessage,
  AIMessage,
} from "@langchain/core/messages";

const model = new ChatGroq({
 model: "openai/gpt-oss-120b",
  temperature: 0.7,
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(request) {
  try {
    const { messages } = await request.json();

    const chatHistory = [
      new SystemMessage(
        "You are a helpful general-purpose AI assistant. Answer questions clearly, politely, and accurately. Use Markdown formatting when needed."
      ),

      ...messages.map((message) => {
        if (message.role === "user") {
          return new HumanMessage(message.content);
        } else {
          return new AIMessage(message.content);
        }
      }),
    ];

    const response = await model.invoke(chatHistory);

    return Response.json({
      reply: response.content,
    });

  } catch (error) {
    console.error("Chat API Error:", error);

    return Response.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

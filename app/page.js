
"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage(e) {
    e.preventDefault();

    if (!input.trim() || loading) return;

    const userMessage = {
      role: "user",
      content: input,
    };

    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: updatedMessages,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to get response");
      }

      const aiMessage = {
        role: "assistant",
        content: data.reply,
      };

      setMessages([...updatedMessages, aiMessage]);

    } catch (error) {
      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content: "Sorry, something went wrong. Please try again.",
        },
      ]);
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-gray-100 flex justify-center items-center p-4">

      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg flex flex-col h-[85vh]">

        <div className="bg-blue-600 text-white p-5 rounded-t-2xl">
          <h1 className="text-2xl font-bold">
            AI Chatbot
          </h1>
          <p className="text-sm text-blue-100">
            Ask me anything!
          </p>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">

          {messages.length === 0 && (
            <div className="text-center text-gray-500 mt-20">
              <h2 className="text-xl font-semibold">
                Welcome!
              </h2>
              <p>Start a conversation with your AI assistant.</p>
            </div>
          )}

          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${
                message.role === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-xl ${
                  message.role === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-800"
                }`}
              >
                <ReactMarkdown>
                  {message.content}
                </ReactMarkdown>
              </div>
            </div>
          ))}

          {loading && (
            <p className="text-gray-500 text-sm">
              AI is thinking...
            </p>
          )}

        </div>

        <form
          onSubmit={sendMessage}
          className="p-4 border-t flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            Send
          </button>
        </form>

      </div>

    </main>
  );
}

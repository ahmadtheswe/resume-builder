"use client";

import { useState } from "react";
import { useSendMessage } from "./hooks/useSendMessage";
import { ChatInput } from "./components/ChatInput";
import { ChatHeader } from "./components/ChatHeader";
import { ChatMessages } from "./components/ChatMessages";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm your AI assistant. How can I help you today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");

  const sendMessageMutation = useSendMessage((assistantMessage) => {
    setMessages((prev) => [...prev, assistantMessage]);
  });

  const handleSubmit = () => {
    if (!input.trim() || sendMessageMutation.isPending) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    const messageContent = input;
    setInput("");

    sendMessageMutation.mutate({
      message: messageContent,
    });
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <ChatHeader />

      <ChatMessages
        messages={messages}
        isLoading={sendMessageMutation.isPending}
        isError={sendMessageMutation.isError}
      />

      <ChatInput
        value={input}
        onChange={setInput}
        onSubmit={handleSubmit}
        disabled={sendMessageMutation.isPending}
      />
    </div>
  );
}

export default ChatPage;

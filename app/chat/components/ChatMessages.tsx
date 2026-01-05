import { ChatMessage } from "./ChatMessage";
import { ChatLoadingIndicator } from "./ChatLoadingIndicator";
import { ChatError } from "./ChatError";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface ChatMessagesProps {
  messages: Message[];
  isLoading?: boolean;
  isError?: boolean;
  errorMessage?: string;
}

export function ChatMessages({
  messages,
  isLoading = false,
  isError = false,
  errorMessage,
}: ChatMessagesProps) {
  return (
    <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 flex flex-col-reverse">
      {messages.map((message) => (
        <ChatMessage
          key={message.id}
          role={message.role}
          content={message.content}
          timestamp={message.timestamp}
        />
      ))}

      {isLoading && <ChatLoadingIndicator />}

      {isError && <ChatError message={errorMessage} />}
    </div>
  );
}

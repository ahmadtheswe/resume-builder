interface ChatErrorProps {
  message?: string;
}

export function ChatError({
  message = "Failed to send message. Please try again.",
}: ChatErrorProps) {
  return (
    <div className="flex justify-center">
      <div className="bg-red-50 text-red-600 border border-red-200 rounded-lg px-4 py-3 text-sm">
        {message}
      </div>
    </div>
  );
}

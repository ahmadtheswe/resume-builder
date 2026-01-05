interface ChatHeaderProps {
  title?: string;
  subtitle?: string;
}

export function ChatHeader({
  title = "Chat Assistant",
  subtitle = "Ask me anything",
}: ChatHeaderProps) {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
      <p className="text-sm text-gray-500">{subtitle}</p>
    </div>
  );
}

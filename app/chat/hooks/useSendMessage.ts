import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ChatService } from '@/lib/services/chat.service';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface SendMessageVariables {
  message: string;
  conversationId?: string;
}

export function useSendMessage(onSuccess?: (message: Message) => void) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (variables: SendMessageVariables) => {
      const response = await ChatService.sendMessage({
        message: variables.message,
        conversationId: variables.conversationId,
      });

      return {
        id: response.id,
        role: 'assistant' as const,
        content: response.content,
        timestamp: new Date(response.timestamp),
      };
    },
    onSuccess: (data) => {
      // Invalidate and refetch any queries if needed
      // queryClient.invalidateQueries({ queryKey: ['chat'] });
      onSuccess?.(data);
    },
    onError: (error) => {
      console.error('Failed to send message:', error);
    },
  });
}

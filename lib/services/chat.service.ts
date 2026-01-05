interface SendMessageRequest {
  message: string;
  conversationId?: string;
}

interface SendMessageResponse {
  id: string;
  content: string;
  timestamp: Date;
}

export class ChatService {
  private static baseUrl = '/api/v1/ai';

  static async sendMessage(data: SendMessageRequest): Promise<SendMessageResponse> {
    // TODO: Replace with actual API call
    // Example implementation:
    // const response = await fetch(this.baseUrl, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify(data),
    // });
    // 
    // if (!response.ok) {
    //   throw new Error('Failed to send message');
    // }
    // 
    // return response.json();

    // Simulate API call for template
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: Date.now().toString(),
          content: 'This is a template response. Connect to your AI API to get real responses.',
          timestamp: new Date(),
        });
      }, 1000);
    });
  }
}

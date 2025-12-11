declare global {
  interface Window {
    puter: Puter;
  }

  interface Puter {
    ai: PuterAI;
  }

  interface PuterAI {
    chat: (
      prompt: string | Array<{ role: string; content: string }>,
      options?: {
        model?: string;
        stream?: boolean;
        temperature?: number;
        max_tokens?: number;
      }
    ) => Promise<PuterChatResponse | AsyncIterable<PuterStreamPart>>;
  }

  interface PuterChatResponse {
    message?: {
      content: string;
    };
    toString(): string;
  }

  interface PuterStreamPart {
    text?: string;
  }

  const puter: Puter;
}

export {};

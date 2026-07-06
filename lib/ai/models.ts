export const DEFAULT_CHAT_MODEL = "azure/gpt-4o";

export const titleModel = {
  id: "azure/gpt-4o-mini",
  name: "GPT-4o Mini",
  provider: "azure",
  description: "Fast model for title generation",
  gatewayOrder: [],
} as ChatModel;

export type ModelCapabilities = {
  tools: boolean;
  vision: boolean;
  reasoning: boolean;
};

export type ChatModel = {
  id: string;
  name: string;
  provider: string;
  description: string;
  gatewayOrder?: string[];
  reasoningEffort?: "none" | "minimal" | "low" | "medium" | "high";
};

export type ImageModel = {
  id: string;
  name: string;
  provider: string;
  description: string;
  size?: string;
};

export const chatModels: ChatModel[] = [
  {
    id: "azure/gpt-4o",
    name: "GPT-4o",
    provider: "azure",
    description: "Azure OpenAI GPT-4o",
  },
  {
    id: "azure/gpt-4-turbo",
    name: "GPT-4 Turbo",
    provider: "azure",
    description: "Azure OpenAI GPT-4 Turbo",
  },
  {
    id: "azure/gpt-4o-mini",
    name: "GPT-4o Mini",
    provider: "azure",
    description: "Azure OpenAI GPT-4o Mini",
  },
  {
    id: "azure/gpt-35-turbo",
    name: "GPT-3.5 Turbo",
    provider: "azure",
    description: "Azure OpenAI GPT-3.5 Turbo",
  },
];

export const imageModels: ImageModel[] = [
  {
    id: "azure/dall-e-3",
    name: "DALL-E 3",
    provider: "azure",
    description: "Azure OpenAI DALL-E 3 - High-quality image generation",
    size: "1024x1024",
  },
  {
    id: "azure/dall-e-2",
    name: "DALL-E 2",
    provider: "azure",
    description: "Azure OpenAI DALL-E 2 - Fast image generation",
    size: "1024x1024",
  },
];

export async function getCapabilities(): Promise<
  Record<string, ModelCapabilities>
> {
  return {
    "azure/gpt-4o": { tools: true, vision: true, reasoning: false },
    "azure/gpt-4-turbo": { tools: true, vision: true, reasoning: false },
    "azure/gpt-4o-mini": { tools: true, vision: true, reasoning: false },
    "azure/gpt-35-turbo": { tools: true, vision: false, reasoning: false },
  };
}

export function getActiveModels(): ChatModel[] {
  return chatModels;
}

export const allowedModelIds = new Set(chatModels.map((m) => m.id));

export const modelsByProvider = chatModels.reduce(
  (acc, model) => {
    if (!acc[model.provider]) {
      acc[model.provider] = [];
    }
    acc[model.provider].push(model);
    return acc;
  },
  {} as Record<string, ChatModel[]>
);

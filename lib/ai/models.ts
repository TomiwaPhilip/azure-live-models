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
  // Azure OpenAI Models
  {
    id: "azure/gpt-4o",
    name: "GPT-4o",
    provider: "azure",
    description: "Azure OpenAI GPT-4o - Latest multimodal model",
  },
  {
    id: "azure/gpt-4-turbo",
    name: "GPT-4 Turbo",
    provider: "azure",
    description: "Azure OpenAI GPT-4 Turbo - High-performance model",
  },
  {
    id: "azure/gpt-4o-mini",
    name: "GPT-4o Mini",
    provider: "azure",
    description: "Azure OpenAI GPT-4o Mini - Fast and cost-effective",
  },
  {
    id: "azure/gpt-35-turbo",
    name: "GPT-3.5 Turbo",
    provider: "azure",
    description: "Azure OpenAI GPT-3.5 Turbo - Reliable and fast",
  },
  // Other providers (kept for compatibility)
  {
    id: "deepseek/deepseek-v3.2",
    name: "DeepSeek V3.2",
    provider: "deepseek",
    description: "Fast and capable model with tool use",
    gatewayOrder: ["bedrock", "deepinfra"],
  },
  {
    id: "moonshotai/kimi-k2.5",
    name: "Kimi K2.5",
    provider: "moonshotai",
    description: "Moonshot AI flagship model",
    gatewayOrder: ["fireworks", "bedrock"],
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
  const results = await Promise.all(
    chatModels.map(async (model) => {
      try {
        const res = await fetch(
          `https://ai-gateway.vercel.sh/v1/models/${model.id}/endpoints`,
          { next: { revalidate: 86_400 } }
        );
        if (!res.ok) {
          return [model.id, { tools: false, vision: false, reasoning: false }];
        }

        const json = await res.json();
        const endpoints = json.data?.endpoints ?? [];
        const params = new Set(
          endpoints.flatMap(
            (e: { supported_parameters?: string[] }) =>
              e.supported_parameters ?? []
          )
        );
        const inputModalities = new Set(
          json.data?.architecture?.input_modalities ?? []
        );

        return [
          model.id,
          {
            tools: params.has("tools"),
            vision: inputModalities.has("image"),
            reasoning: params.has("reasoning"),
          },
        ];
      } catch {
        return [model.id, { tools: false, vision: false, reasoning: false }];
      }
    })
  );

  return Object.fromEntries(results);
}

export const isDemo = process.env.IS_DEMO === "1";

type GatewayModel = {
  id: string;
  name: string;
  type?: string;
  tags?: string[];
};

export type GatewayModelWithCapabilities = ChatModel & {
  capabilities: ModelCapabilities;
};

export async function getAllGatewayModels(): Promise<
  GatewayModelWithCapabilities[]
> {
  try {
    const res = await fetch("https://ai-gateway.vercel.sh/v1/models", {
      next: { revalidate: 86_400 },
    });
    if (!res.ok) {
      return [];
    }

    const json = await res.json();
    return (json.data ?? [])
      .filter((m: GatewayModel) => m.type === "language")
      .map((m: GatewayModel) => ({
        id: m.id,
        name: m.name,
        provider: m.id.split("/")[0],
        description: "",
        capabilities: {
          tools: m.tags?.includes("tool-use") ?? false,
          vision: m.tags?.includes("vision") ?? false,
          reasoning: m.tags?.includes("reasoning") ?? false,
        },
      }));
  } catch {
    return [];
  }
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

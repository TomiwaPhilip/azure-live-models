import type { ChatModel } from "./models";
import { chatModels, DEFAULT_CHAT_MODEL } from "./models";

function parseList(value?: string): string[] {
  if (!value) {
    return [];
  }

  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function formatDeploymentName(name: string): string {
  return name
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function getConfiguredAzureChatModels(): ChatModel[] {
  const configured = parseList(process.env.AZURE_OPENAI_CHAT_DEPLOYMENTS);

  if (process.env.AZURE_OPENAI_DEPLOYMENT_NAME) {
    configured.unshift(process.env.AZURE_OPENAI_DEPLOYMENT_NAME);
  }

  const uniqueDeployments = [...new Set(configured)];

  if (uniqueDeployments.length === 0) {
    return chatModels;
  }

  return uniqueDeployments.map((deployment) => ({
    id: `azure/${deployment}`,
    name: formatDeploymentName(deployment),
    provider: "azure",
    description: `Azure deployment: ${deployment}`,
  }));
}

export function getDefaultConfiguredAzureChatModel(): string {
  const configured = getConfiguredAzureChatModels();
  return configured[0]?.id ?? DEFAULT_CHAT_MODEL;
}

export function isConfiguredAzureChatModel(modelId: string): boolean {
  if (!modelId.startsWith("azure/")) {
    return false;
  }

  const allowed = new Set(getConfiguredAzureChatModels().map((m) => m.id));
  return allowed.has(modelId);
}

import type { ChatModel, ImageModel } from "./models";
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
  // Both variables support a comma-separated list of deployment names so
  // multiple Azure deployments show up in the UI. AZURE_OPENAI_DEPLOYMENT_NAME
  // is treated as the primary/default deployment (its first entry is used as
  // the default selection).
  const primary = parseList(process.env.AZURE_OPENAI_DEPLOYMENT_NAME);
  const extras = parseList(process.env.AZURE_OPENAI_CHAT_DEPLOYMENTS);
  const configured = [...primary, ...extras];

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

export function getConfiguredAzureImageModels(): ImageModel[] {
  // Same convention as chat models: AZURE_OPENAI_IMAGE_DEPLOYMENT_NAME can be
  // a single deployment or a comma-separated list. AZURE_OPENAI_IMAGE_DEPLOYMENTS
  // is an additional list, kept for symmetry with the chat variables.
  const primary = parseList(process.env.AZURE_OPENAI_IMAGE_DEPLOYMENT_NAME);
  const extras = parseList(process.env.AZURE_OPENAI_IMAGE_DEPLOYMENTS);
  const configured = [...primary, ...extras];
  const uniqueDeployments = [...new Set(configured)];

  return uniqueDeployments.map((deployment) => ({
    id: `azure/${deployment}`,
    name: formatDeploymentName(deployment),
    provider: "azure",
    description: `Azure image deployment: ${deployment}`,
    size: "1024x1024",
  }));
}

export function isConfiguredAzureImageModel(modelId: string): boolean {
  if (!modelId.startsWith("azure/")) {
    return false;
  }
  const allowed = new Set(getConfiguredAzureImageModels().map((m) => m.id));
  return allowed.has(modelId);
}

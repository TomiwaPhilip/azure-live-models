import { customProvider, gateway } from "ai";
import { createOpenAI } from "@ai-sdk/openai";
import { isTestEnvironment } from "../constants";
import { titleModel } from "./models";

export const myProvider = isTestEnvironment
  ? (() => {
      const { chatModel, titleModel } = require("./models.mock");
      return customProvider({
        languageModels: {
          "chat-model": chatModel,
          "title-model": titleModel,
        },
      });
    })()
  : null;

export function getLanguageModel(modelId: string) {
  if (isTestEnvironment && myProvider) {
    return myProvider.languageModel(modelId);
  }

  if (modelId.startsWith("azure/")) {
    return getAzureClient().languageModel(
      getAzureLanguageDeployment(modelId) as never
    );
  }

  return gateway.languageModel(modelId);
}

export function getTitleModel() {
  if (isTestEnvironment && myProvider) {
    return myProvider.languageModel("title-model");
  }

  return getLanguageModel(titleModel.id);
}

export function getImageModel(modelId: string) {
  if (modelId.startsWith("azure/")) {
    return getAzureClient().imageModel(getAzureImageDeployment(modelId) as never);
  }

  return gateway.imageModel(modelId);
}

function getAzureClient() {
  const resourceName = process.env.AZURE_OPENAI_RESOURCE_NAME;
  const apiKey = process.env.AZURE_OPENAI_API_KEY;

  if (!resourceName || !apiKey) {
    throw new Error(
      "Missing Azure OpenAI configuration. Set AZURE_OPENAI_RESOURCE_NAME and AZURE_OPENAI_API_KEY."
    );
  }

  return createOpenAI({
    apiKey,
    baseURL: `https://${resourceName}.openai.azure.com/openai/v1`,
  });
}

function getAzureLanguageDeployment(modelId: string) {
  const configuredDefault = process.env.AZURE_OPENAI_DEPLOYMENT_NAME;
  const deploymentFromModelId = modelId.startsWith("azure/")
    ? modelId.slice("azure/".length)
    : null;

  return deploymentFromModelId || configuredDefault || "gpt-4o";
}

function getAzureImageDeployment(modelId: string) {
  const configuredImage = process.env.AZURE_OPENAI_IMAGE_DEPLOYMENT_NAME;
  const deploymentFromModelId = modelId.startsWith("azure/")
    ? modelId.slice("azure/".length)
    : null;

  return (
    deploymentFromModelId ||
    configuredImage ||
    process.env.AZURE_OPENAI_DEPLOYMENT_NAME ||
    "dall-e-3"
  );
}

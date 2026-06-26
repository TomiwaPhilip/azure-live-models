import { customProvider, gateway } from "ai";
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

  // For Azure models, the gateway will handle routing based on the model ID
  // Make sure AZURE_OPENAI_* env vars are set for azure/* models
  return gateway.languageModel(modelId);
}

export function getTitleModel() {
  if (isTestEnvironment && myProvider) {
    return myProvider.languageModel("title-model");
  }
  
  // Use the title model through the gateway
  return gateway.languageModel(titleModel.id);
}

export function getImageModel(modelId: string) {
  // The gateway handles routing for image models
  // Ensure AZURE_OPENAI_* env vars are set for azure/* models
  return gateway.imageModel(modelId);
}

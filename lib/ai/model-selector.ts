/**
 * Model Selector Context and Hooks
 * Manages the currently selected chat and image models across the app
 */

export type SelectedModels = {
  chatModel: string;
  imageModel: string | null;
};

export const DEFAULT_SELECTED_MODELS: SelectedModels = {
  chatModel: "azure/gpt-4o",
  imageModel: "azure/dall-e-3",
};

export function useModelSelector() {
  // In a real app, this would be a React Context or state management
  // For now, we'll use localStorage on the client side
  if (typeof window === "undefined") {
    return DEFAULT_SELECTED_MODELS;
  }

  try {
    const stored = localStorage.getItem("selected-models");
    if (stored) {
      return JSON.parse(stored) as SelectedModels;
    }
  } catch {
    // Fall back to defaults if parsing fails
  }

  return DEFAULT_SELECTED_MODELS;
}

export function setSelectedModels(models: Partial<SelectedModels>) {
  if (typeof window === "undefined") return;

  try {
    const current = useModelSelector();
    const updated = { ...current, ...models };
    localStorage.setItem("selected-models", JSON.stringify(updated));
  } catch {
    // Silently fail if localStorage is not available
  }
}

"use client";

import React, { useState, useEffect } from "react";
import { chatModels, imageModels } from "@/lib/ai/models";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function ModelSelector() {
  const [chatModel, setChatModel] = useState<string>("azure/gpt-4o");
  const [imageModel, setImageModel] = useState<string | null>("azure/dall-e-3");
  const [mounted, setMounted] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("selected-models");
      if (stored) {
        const { chatModel: savedChat, imageModel: savedImage } =
          JSON.parse(stored);
        if (savedChat) setChatModel(savedChat);
        if (savedImage) setImageModel(savedImage);
      }
    } catch {
      // Fail silently
    }
    setMounted(true);
  }, []);

  // Save to localStorage whenever models change
  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem(
        "selected-models",
        JSON.stringify({
          chatModel,
          imageModel,
        })
      );
    } catch {
      // Fail silently
    }
  }, [chatModel, imageModel, mounted]);

  if (!mounted) {
    return null;
  }

  return (
    <div className="flex gap-4 p-4 bg-slate-50 dark:bg-slate-950 border-b rounded-lg">
      {/* Chat Model Selector */}
      <div className="flex-1">
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300 block mb-2">
          Chat Model
        </label>
        <Select value={chatModel} onValueChange={setChatModel}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {chatModels.map((model) => (
              <SelectItem key={model.id} value={model.id}>
                <div>
                  <div className="font-medium">{model.name}</div>
                  <div className="text-xs text-slate-500">
                    {model.description}
                  </div>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Image Model Selector */}
      <div className="flex-1">
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300 block mb-2">
          Image Generation (Optional)
        </label>
        <Select
          value={imageModel || "none"}
          onValueChange={(value) =>
            setImageModel(value === "none" ? null : value)
          }
        >
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">
              <span>None (Text only)</span>
            </SelectItem>
            {imageModels.map((model) => (
              <SelectItem key={model.id} value={model.id}>
                <div>
                  <div className="font-medium">{model.name}</div>
                  <div className="text-xs text-slate-500">
                    {model.description}
                  </div>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

import { NextRequest, NextResponse } from "next/server";
import { getImageModel } from "@/lib/ai/providers";

export async function POST(req: NextRequest) {
  try {
    const { prompt, imageModel } = await req.json();

    if (!prompt) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    if (!imageModel) {
      return NextResponse.json(
        { error: "Image model is required" },
        { status: 400 }
      );
    }

    // Get the image model instance
    const model = getImageModel(imageModel);

    // Generate the image
    const result = await model.doGenerate({
      prompt,
      n: 1,
      size: "1024x1024",
      quality: "hd",
      style: "natural",
    } as any); // Type assertion needed for custom parameters

    // The result structure depends on the AI SDK version
    // Typically returns { images: [...] } or similar
    return NextResponse.json({
      success: true,
      result: result,
    });
  } catch (error) {
    console.error("Image generation error:", error);
    
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    
    return NextResponse.json(
      { 
        error: "Image generation failed",
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}

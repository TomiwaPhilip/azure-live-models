"use client";

import { useCallback, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function extensionFromMediaType(mediaType?: string) {
  if (!mediaType) {
    return "png";
  }
  const map: Record<string, string> = {
    "image/png": "png",
    "image/jpeg": "jpg",
    "image/jpg": "jpg",
    "image/webp": "webp",
    "image/gif": "gif",
  };
  return map[mediaType] ?? mediaType.split("/")[1] ?? "png";
}

export function GeneratedImage({
  url,
  mediaType,
  alt = "Generated image",
  fileName,
}: {
  url: string;
  mediaType?: string;
  alt?: string;
  fileName?: string;
}) {
  const [loaded, setLoaded] = useState(false);

  const handleDownload = useCallback(() => {
    const ext = extensionFromMediaType(mediaType);
    const name =
      fileName ?? `generated-${new Date().toISOString().replace(/[:.]/g, "-")}.${ext}`;
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }, [url, mediaType, fileName]);

  return (
    <div
      className="group/genimg relative w-full max-w-[560px] overflow-hidden rounded-2xl border border-border/40 bg-muted shadow-[var(--shadow-card)]"
      data-testid="generated-image"
    >
      <div className="relative w-full bg-black/5">
        {/* biome-ignore lint/performance/noImgElement: data-URL image, no next/image optimization */}
        <img
          alt={alt}
          className={cn(
            "block h-auto max-h-[70vh] w-full object-contain transition-opacity duration-300",
            loaded ? "opacity-100" : "opacity-0"
          )}
          onLoad={() => setLoaded(true)}
          src={url}
        />
        {!loaded && (
          <div className="absolute inset-0 aspect-square animate-pulse bg-muted-foreground/10" />
        )}
      </div>
      <div className="flex items-center justify-between gap-2 border-border/40 border-t bg-background/60 px-3 py-2 backdrop-blur-sm">
        <span className="truncate text-muted-foreground text-xs">
          {mediaType ?? "image"}
        </span>
        <div className="flex items-center gap-2">
          <Button
            asChild
            className="h-7 px-2 text-xs"
            size="sm"
            variant="ghost"
          >
            <a href={url} rel="noopener noreferrer" target="_blank">
              Open
            </a>
          </Button>
          <Button
            className="h-7 px-2 text-xs"
            onClick={handleDownload}
            size="sm"
            variant="secondary"
          >
            Download
          </Button>
        </div>
      </div>
    </div>
  );
}

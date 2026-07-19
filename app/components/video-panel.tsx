"use client";

import { Video, Radio } from "lucide-react";
import { cn } from "@/app/lib/utils";

interface VideoPanelProps {
  streamPath?: string;
  label?: string;
}

export function VideoPanel({ streamPath, label }: VideoPanelProps) {
  const hasStream = Boolean(streamPath);

  return (
    <div className="relative flex aspect-video w-full flex-col overflow-hidden rounded-xl border border-nd-border bg-black">
      {hasStream ? (
        <div className="flex flex-1 items-center justify-center">
          <div className="text-center">
            <Radio className="mx-auto h-8 w-8 animate-pulse text-nd-accent" strokeWidth={1.5} />
            <p className="mt-2 font-mono text-caption text-nd-text-secondary">Connecting to {streamPath}</p>
          </div>
        </div>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 text-nd-text-secondary">
          <Video className="h-10 w-10" strokeWidth={1.5} />
          <p className="font-mono text-caption uppercase">No video feed</p>
        </div>
      )}

      <div className="absolute left-3 top-3 flex items-center gap-2 rounded bg-nd-black/70 px-2 py-1 backdrop-blur-sm">
        <div className={cn("h-2 w-2 rounded-full", hasStream ? "bg-nd-accent animate-pulse" : "bg-nd-text-disabled")} />
        <span className="font-mono text-caption text-nd-text-primary">{label || "Live feed"}</span>
      </div>
    </div>
  );
}

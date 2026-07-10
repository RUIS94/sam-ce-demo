import { ArrowLeft, Chrome, Lock, RotateCcw, X } from "lucide-react";

import { SamMark } from "./sam-mark";

type BrowserChromeProps = {
  url: string;
  onExtClick: () => void;
  recording: boolean;
  paused: boolean;
};

export function BrowserChrome({ url, onExtClick, recording, paused }: BrowserChromeProps) {
  return (
    <div className="sticky top-0 z-40 border-b border-border bg-[oklch(0.97_0.008_260)]/95 backdrop-blur">
      <div className="flex items-center gap-2 px-4 pt-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          Chrome — Mock Preview
        </span>
      </div>
      <div className="flex items-end gap-1 px-4 pt-2">
        <div className="flex min-w-0 max-w-[280px] items-center gap-2 rounded-t-lg bg-background px-3 py-2 text-xs">
          <div className="grid h-4 w-4 place-items-center rounded-sm bg-primary/10 text-primary">
            <Chrome size={11} />
          </div>
          <span className="truncate text-foreground">Inbox — Gmail</span>
          <X size={12} className="text-muted-foreground" />
        </div>
      </div>
      <div className="flex items-center gap-2 border-t border-border bg-background px-4 py-2">
        <button className="grid h-7 w-7 place-items-center rounded-full text-muted-foreground hover:bg-secondary">
          <ArrowLeft size={14} />
        </button>
        <button className="grid h-7 w-7 place-items-center rounded-full text-muted-foreground hover:bg-secondary">
          <RotateCcw size={13} />
        </button>
        <div className="flex flex-1 items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-xs text-muted-foreground">
          <Lock size={12} />
          <span className="truncate">{url}</span>
        </div>
        <button
          onClick={onExtClick}
          className="relative grid h-8 w-8 place-items-center rounded-full border border-transparent transition hover:border-border hover:bg-secondary"
          aria-label="SAM extension"
        >
          <SamMark className="h-7 w-7 drop-shadow-[0_1px_3px_rgba(0,0,0,0.12)]" />
          {recording && (
            <span className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5">
              <span
                className={`absolute inline-flex h-full w-full rounded-full ${paused ? "bg-muted-foreground" : "animate-ping bg-destructive opacity-75"}`}
              />
              <span
                className={`relative inline-flex h-2.5 w-2.5 rounded-full ${paused ? "bg-muted-foreground" : "bg-destructive"}`}
              />
            </span>
          )}
        </button>
      </div>
    </div>
  );
}

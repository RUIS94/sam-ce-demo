import { AlertTriangle, ArrowLeft, Chrome, Lock, RotateCcw, WifiOff, X } from "lucide-react";
import * as React from "react";

import { SamMark } from "./sam-mark";

type BrowserChromeProps = {
  url: string;
  onExtClick: () => void;
  onInterrupt: (kind: "recording" | "network") => void;
  onAnchorChange: (anchor: { top: number; right: number }) => void;
  recording: boolean;
  paused: boolean;
  interrupted: boolean;
};

export function BrowserChrome({
  url,
  onExtClick,
  onInterrupt,
  onAnchorChange,
  recording,
  paused,
  interrupted,
}: BrowserChromeProps) {
  const extRef = React.useRef<HTMLButtonElement | null>(null);

  const measure = React.useCallback(() => {
    const el = extRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    onAnchorChange({
      top: rect.bottom + 10,
      right: Math.max(12, window.innerWidth - rect.right),
    });
  }, [onAnchorChange]);

  React.useLayoutEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
    };
  }, [measure]);

  return (
    <div className="sticky top-0 z-40 border-b border-border bg-[oklch(0.97_0.008_260)]/95 backdrop-blur">
      <div className="flex items-center gap-2 px-4 pt-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 min-w-0 flex-1 truncate text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          Chrome — Mock Preview
        </span>
        <div className="ml-auto flex shrink-0 items-center gap-2">
          <button
            onClick={() => onInterrupt("recording")}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-destructive/25 bg-destructive/8 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-destructive transition hover:bg-destructive/12"
          >
            <AlertTriangle size={11} />
            Recording Interrupt UI
          </button>
          <button
            onClick={() => onInterrupt("network")}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-destructive/25 bg-destructive/8 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-destructive transition hover:bg-destructive/12"
          >
            <WifiOff size={11} />
            Network Interrupt UI
          </button>
        </div>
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
          ref={extRef}
          onClick={() => {
            measure();
            onExtClick();
          }}
          className="relative grid h-8 w-8 place-items-center rounded-full border border-transparent transition hover:border-border hover:bg-secondary"
          aria-label="SAM extension"
        >
          <SamMark className="h-7 w-7 drop-shadow-[0_1px_3px_rgba(0,0,0,0.12)]" />
          {interrupted ? (
            <span className="absolute -right-1 -top-1 grid h-4.5 w-4.5 place-items-center rounded-full bg-destructive text-[11px] font-bold leading-none text-white shadow-[0_0_0_2px_white]">
              !
            </span>
          ) : (
            recording && (
              <span className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5">
                <span
                  className={`absolute inline-flex h-full w-full rounded-full ${paused ? "bg-muted-foreground" : "animate-ping bg-destructive opacity-75"}`}
                />
                <span
                  className={`relative inline-flex h-2.5 w-2.5 rounded-full ${paused ? "bg-muted-foreground" : "bg-destructive"}`}
                />
              </span>
            )
          )}
        </button>
      </div>
    </div>
  );
}

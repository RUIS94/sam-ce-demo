import type { ReactNode } from "react";
import {
  Mic,
  MicOff,
  Minus,
  Pause,
  PictureInPicture2,
  Play,
  Settings,
  Square,
  Trash2,
} from "lucide-react";

import { LOGO, MAX_SECONDS } from "./constants";
import { useDraggable } from "./use-draggable";
import { formatTime } from "./utils";

type FloatingBarProps = {
  seconds: number;
  paused: boolean;
  micOn: boolean;
  onMic: () => void;
  onPause: () => void;
  onStop: () => void;
  onCancel: () => void;
  onSettings: () => void;
  settingsOpen: boolean;
  onPip: () => void;
  onMinimize: () => void;
};

export function FloatingBar({
  seconds,
  paused,
  micOn,
  onMic,
  onPause,
  onStop,
  onCancel,
  onSettings,
  settingsOpen,
  onPip,
  onMinimize,
}: FloatingBarProps) {
  const { pos, onMouseDown } = useDraggable({
    x: 24,
    y: typeof window !== "undefined" ? window.innerHeight - 100 : 600,
  });

  return (
    <div className="fixed z-[60] select-none" style={{ left: pos.x, top: pos.y }}>
      <div className="flex items-center gap-2.5 rounded-full border border-white/20 bg-gradient-to-r from-accent/95 via-accent/95 to-accent/90 px-2.5 py-2 text-foreground shadow-bar backdrop-blur">
        <div
          onMouseDown={onMouseDown}
          className="flex cursor-grab items-center gap-3 rounded-full pl-1 pr-2 active:cursor-grabbing"
          title="Drag"
        >
          <img src={LOGO} alt="SAM" className="h-8 w-8 rounded-full ring-2 ring-white/40" />
          <div className="flex items-baseline gap-2 font-mono text-[15px] leading-none">
            <span className="inline-flex items-center gap-2 font-semibold">
              <span
                className={`inline-block h-2.5 w-2.5 rounded-full ring-2 ring-white/60 ${paused ? "bg-white" : "animate-pulse bg-destructive"}`}
              />
              <span className="text-[18px] font-semibold">{formatTime(seconds)}</span>
            </span>
            <span className="text-[13px] font-semibold text-white/80">
              / {formatTime(MAX_SECONDS)}
            </span>
          </div>
        </div>

        <BarBtn
          label={micOn ? "Mute mic" : "Unmute mic"}
          onClick={onMic}
          tone={micOn ? "primary" : "primary-muted"}
        >
          {micOn ? <Mic size={16} /> : <MicOff size={16} />}
        </BarBtn>
        <BarBtn
          label={paused ? "Resume" : "Pause"}
          onClick={onPause}
          tone={paused ? "success" : "primary"}
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </BarBtn>
        <BarBtn label="Stop & save" onClick={onStop} tone="stop">
          <Square size={13} className="fill-current" />
        </BarBtn>
        <BarBtn label="Discard" onClick={onCancel} tone="primary">
          <Trash2 size={16} />
        </BarBtn>

        <div className="relative">
          <BarBtn label="Settings" onClick={onSettings} active={settingsOpen} tone="white-primary">
            <Settings size={16} />
          </BarBtn>
          {settingsOpen && (
            <div className="absolute bottom-full right-0 mb-2 w-56 rounded-xl border border-border bg-popover p-3 text-xs text-foreground shadow-panel">
              <div className="mb-2 font-semibold">Recording settings</div>
              <label className="mb-2 block text-muted-foreground">
                Microphone
                <select className="mt-1 w-full rounded-md border border-border bg-background px-2 py-1 text-foreground">
                  <option>MacBook Pro Microphone</option>
                  <option>AirPods Pro</option>
                </select>
              </label>
              <label className="flex items-center justify-between text-muted-foreground">
                Capture tab audio
                <input type="checkbox" defaultChecked className="accent-[oklch(0.58_0.22_275)]" />
              </label>
              <label className="mt-2 flex items-center justify-between text-muted-foreground">
                Auto-transcribe
                <input type="checkbox" defaultChecked className="accent-[oklch(0.58_0.22_275)]" />
              </label>
            </div>
          )}
        </div>
        <BarBtn label="Picture in picture" onClick={onPip} tone="white-primary">
          <PictureInPicture2 size={16} />
        </BarBtn>
        <BarBtn label="Minimize" onClick={onMinimize} tone="white-primary">
          <Minus size={16} />
        </BarBtn>
      </div>
    </div>
  );
}

function BarBtn({
  children,
  onClick,
  label,
  tone = "default",
  active,
}: {
  children: ReactNode;
  onClick?: () => void;
  label: string;
  tone?:
    | "default"
    | "danger"
    | "stop"
    | "muted"
    | "accent"
    | "success"
    | "primary"
    | "primary-muted"
    | "primary-text"
    | "white-primary"
    | "white";
  active?: boolean;
}) {
  const toneCls =
    tone === "danger"
      ? "bg-red-500 text-white hover:bg-red-600"
      : tone === "stop"
        ? "bg-red-500 text-white hover:bg-red-600"
        : tone === "muted"
          ? "bg-[oklch(0.58_0.22_275/0.45)] text-white hover:bg-[oklch(0.58_0.22_275/0.55)]"
          : tone === "success"
            ? "bg-[oklch(0.68_0.15_155/0.92)] text-white hover:bg-[oklch(0.68_0.15_155/0.82)]"
            : tone === "primary"
              ? "bg-[oklch(0.58_0.22_275/0.92)] text-white hover:bg-[oklch(0.58_0.22_275/0.82)]"
              : tone === "primary-muted"
                ? "bg-[oklch(0.58_0.22_275/0.55)] text-white hover:bg-[oklch(0.58_0.22_275/0.65)]"
                : tone === "white"
                  ? "bg-white text-foreground hover:bg-slate-100"
                  : tone === "white-primary"
                    ? "bg-white text-primary hover:bg-slate-100"
                    : tone === "primary-text"
                      ? "bg-transparent text-primary hover:bg-white/10"
                      : tone === "accent"
                        ? "bg-[oklch(0.58_0.22_275/0.18)] text-white hover:bg-[oklch(0.58_0.22_275/0.28)]"
                        : "text-white hover:bg-white/20";

  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`grid h-9 w-9 place-items-center rounded-full transition ${toneCls} ${active ? "ring-2 ring-white/70" : ""}`}
    >
      {children}
    </button>
  );
}

import type { ReactNode } from "react";
import { Mic, MicOff, Pause, Play, Square, Trash2, X } from "lucide-react";

import { LOGO, MAX_SECONDS } from "./constants";
import { useDraggable } from "./use-draggable";
import { formatTime } from "./utils";

type PipWindowProps = {
  seconds: number;
  paused: boolean;
  micOn: boolean;
  onMic: () => void;
  onPause: () => void;
  onStop: () => void;
  onCancel: () => void;
  onExit: () => void;
};

export function PipWindow({
  seconds,
  paused,
  micOn,
  onMic,
  onPause,
  onStop,
  onCancel,
  onExit,
}: PipWindowProps) {
  const { pos, onMouseDown } = useDraggable({ x: 40, y: 40 });

  return (
    <div className="fixed z-[100]" style={{ left: pos.x, top: pos.y }}>
      <div className="w-[260px] overflow-hidden rounded-xl border border-foreground/20 bg-[oklch(0.15_0.03_265)] text-background shadow-[0_20px_60px_-10px_oklch(0_0_0/0.5)]">
        <div
          onMouseDown={onMouseDown}
          className="flex cursor-grab items-center justify-between bg-black/30 px-3 py-1.5 text-[10px] uppercase tracking-wider text-background/60 active:cursor-grabbing"
        >
          <span>Picture in Picture</span>
          <button onClick={onExit} className="hover:text-background" title="Return to browser">
            <X size={12} />
          </button>
        </div>
        <div className="flex items-center gap-3 px-4 py-4">
          <img src={LOGO} alt="" className="h-9 w-9 rounded-full" />
          <div>
            <div className="font-mono text-lg font-semibold">
              <span className={paused ? "text-background/60" : "text-[oklch(0.75_0.2_25)]"}>
                {formatTime(seconds)}
              </span>
            </div>
            <div className="text-[10px] text-background/50">
              {paused ? "Paused" : "Recording"} • max {formatTime(MAX_SECONDS)}
            </div>
          </div>
        </div>
        <div className="flex items-center justify-around border-t border-white/10 py-2">
          <PipBtn label={micOn ? "Mute" : "Unmute"} onClick={onMic}>
            {micOn ? <Mic size={16} /> : <MicOff size={16} />}
          </PipBtn>
          <PipBtn label={paused ? "Resume" : "Pause"} onClick={onPause}>
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </PipBtn>
          <button
            onClick={onStop}
            className="grid h-9 w-9 place-items-center rounded-full bg-destructive text-background hover:brightness-110"
            title="Stop"
          >
            <Square size={13} className="fill-current" />
          </button>
          <PipBtn label="Discard" onClick={onCancel}>
            <Trash2 size={16} />
          </PipBtn>
        </div>
      </div>
    </div>
  );
}

function PipBtn({
  children,
  onClick,
  label,
}: {
  children: ReactNode;
  onClick?: () => void;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      title={label}
      aria-label={label}
      className="grid h-9 w-9 place-items-center rounded-full text-background/80 hover:bg-white/10 hover:text-background"
    >
      {children}
    </button>
  );
}

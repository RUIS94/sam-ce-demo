import type { MouseEvent as ReactMouseEvent } from "react";

import { SamMark } from "./sam-mark";
import { useDraggable } from "./use-draggable";
import { formatTime } from "./utils";

type MinimizedPillProps = {
  seconds: number;
  paused: boolean;
  onExpand: () => void;
};

export function MinimizedPill({ seconds, paused, onExpand }: MinimizedPillProps) {
  const { pos, onMouseDown, didDragRef } = useDraggable({
    x: 24,
    y: typeof window !== "undefined" ? window.innerHeight - 80 : 600,
  });

  const handleClick = (e: ReactMouseEvent<HTMLButtonElement>) => {
    if (didDragRef.current) {
      didDragRef.current = false;
      e.preventDefault();
      return;
    }

    onExpand();
  };

  return (
    <button
      onMouseDown={onMouseDown}
      onClick={handleClick}
      className="fixed z-[60] cursor-grab rounded-full border-0 bg-transparent p-0 shadow-none active:cursor-grabbing"
      style={{ left: pos.x, top: pos.y }}
      title="Click to expand"
    >
      <span className="relative flex items-center">
        <span className="relative z-10 mr-[-26px] mt-1 flex h-10 w-10 shrink-0 items-center justify-center">
          <SamMark className="h-12 w-12 -translate-y-1 translate-x-[-1px] drop-shadow-[0_2px_8px_rgba(0,0,0,0.2)]" />
        </span>
        <span className="inline-flex min-h-[20px] items-center justify-center gap-2 rounded-[10px] bg-primary/40 px-3 py-1.5 pl-7 shadow-bar">
          <span
            className={`h-2.5 w-2.5 shrink-0 self-center rounded-full ${paused ? "bg-primary" : "bg-destructive animate-pulse"}`}
          />
          <span className="flex self-center items-center pr-2 font-mono text-xs/none font-semibold">
            {formatTime(seconds)}
          </span>
        </span>
      </span>
    </button>
  );
}

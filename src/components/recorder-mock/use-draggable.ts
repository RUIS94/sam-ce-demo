import { useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";

export function useDraggable(initial: { x: number; y: number }) {
  const [pos, setPos] = useState(initial);
  const dragging = useRef<{ dx: number; dy: number } | null>(null);

  const onMouseDown = (e: ReactMouseEvent) => {
    dragging.current = { dx: e.clientX - pos.x, dy: e.clientY - pos.y };

    const move = (ev: MouseEvent) => {
      if (!dragging.current) return;

      setPos({
        x: Math.max(8, Math.min(window.innerWidth - 40, ev.clientX - dragging.current.dx)),
        y: Math.max(8, Math.min(window.innerHeight - 40, ev.clientY - dragging.current.dy)),
      });
    };

    const up = () => {
      dragging.current = null;
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
  };

  return { pos, onMouseDown };
}

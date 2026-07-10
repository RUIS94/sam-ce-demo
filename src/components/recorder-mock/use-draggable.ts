import { useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";

export function useDraggable(initial: { x: number; y: number }) {
  const [pos, setPos] = useState(initial);
  const dragging = useRef<{ dx: number; dy: number; startX: number; startY: number } | null>(null);
  const didDragRef = useRef(false);

  const onMouseDown = (e: ReactMouseEvent) => {
    didDragRef.current = false;
    dragging.current = {
      dx: e.clientX - pos.x,
      dy: e.clientY - pos.y,
      startX: e.clientX,
      startY: e.clientY,
    };

    const move = (ev: MouseEvent) => {
      if (!dragging.current) return;
      const movedX = ev.clientX - dragging.current.startX;
      const movedY = ev.clientY - dragging.current.startY;

      if (!didDragRef.current && Math.hypot(movedX, movedY) > 4) {
        didDragRef.current = true;
      }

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

  return { pos, onMouseDown, didDragRef };
}

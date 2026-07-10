import { AppWindow, Chrome, Monitor } from "lucide-react";
import { useState } from "react";
import type { ReactNode } from "react";

import { LOGO } from "./constants";

type SourcePickerProps = {
  onCancel: () => void;
  onPick: (label: string) => void;
};

export function SourcePicker({ onCancel, onPick }: SourcePickerProps) {
  const [tab, setTab] = useState<"tab" | "window" | "screen">("tab");
  const [selected, setSelected] = useState<string | null>(null);

  const options: Record<string, { label: string; icon: ReactNode }[]> = {
    tab: [
      { label: "Inbox — Gmail", icon: <Chrome size={16} /> },
      { label: "Q3 Planning — Notion", icon: <Chrome size={16} /> },
      { label: "Zoom Meeting", icon: <Chrome size={16} /> },
    ],
    window: [
      { label: "Google Chrome", icon: <AppWindow size={16} /> },
      { label: "Slack", icon: <AppWindow size={16} /> },
    ],
    screen: [{ label: "Entire Screen", icon: <Monitor size={16} /> }],
  };

  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-foreground/40 backdrop-blur-sm">
      <div className="w-[520px] overflow-hidden rounded-2xl border border-border bg-card shadow-panel">
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <img src={LOGO} alt="" className="h-6 w-6 rounded-full" />
          <div className="text-sm font-semibold">Choose what to share</div>
          <div className="ml-auto text-[11px] text-muted-foreground">
            sam.app wants to record audio
          </div>
        </div>
        <div className="flex gap-1 border-b border-border px-3 pt-2">
          {(["tab", "window", "screen"] as const).map((key) => (
            <button
              key={key}
              onClick={() => {
                setTab(key);
                setSelected(null);
              }}
              className={`rounded-t-lg px-3 py-2 text-xs font-medium capitalize transition ${
                tab === key
                  ? "-mb-px border-b-2 border-primary bg-background text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {key === "tab" ? "Chrome Tab" : key === "window" ? "Window" : "Entire Screen"}
            </button>
          ))}
        </div>
        <div className="grid max-h-[280px] grid-cols-2 gap-3 overflow-auto p-4">
          {options[tab].map((option) => (
            <button
              key={option.label}
              onClick={() => setSelected(option.label)}
              className={`group relative overflow-hidden rounded-xl border p-3 text-left transition ${
                selected === option.label
                  ? "border-primary ring-2 ring-primary/30"
                  : "border-border hover:border-primary/40"
              }`}
            >
              <div className="mb-2 aspect-video w-full rounded-md bg-gradient-to-br from-secondary to-secondary/40" />
              <div className="flex items-center gap-2 text-xs">
                <span className="text-muted-foreground">{option.icon}</span>
                <span className="truncate font-medium">{option.label}</span>
              </div>
            </button>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-border px-4 py-3">
          <label className="flex items-center gap-2 text-xs text-muted-foreground">
            <input type="checkbox" defaultChecked className="accent-[oklch(0.58_0.22_275)]" />
            Share tab audio
          </label>
          <div className="flex gap-2">
            <button
              onClick={onCancel}
              className="rounded-lg px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-secondary"
            >
              Cancel
            </button>
            <button
              disabled={!selected}
              onClick={() => selected && onPick(selected)}
              className="rounded-lg bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground transition hover:brightness-110 disabled:opacity-50"
            >
              Share
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

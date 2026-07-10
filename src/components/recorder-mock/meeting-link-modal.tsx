import { Check, Search, TriangleAlert, X } from "lucide-react";

import type { MeetingItem } from "../../hooks/use-recorder-mock";

type MeetingLinkModalProps = {
  meetings: MeetingItem[];
  search: string;
  onSearchChange: (value: string) => void;
  selectedIds: string[];
  error: string | null;
  onToggle: (id: string) => void;
  onSkip: () => void;
  onStart: () => void;
  onClose: () => void;
};

export function MeetingLinkModal({
  meetings,
  search,
  onSearchChange,
  selectedIds,
  error,
  onToggle,
  onSkip,
  onStart,
  onClose,
}: MeetingLinkModalProps) {
  const q = search.trim().toLowerCase();
  const filtered = q.length ? meetings.filter((m) => m.title.toLowerCase().includes(q)) : meetings;

  const selectedSet = new Set(selectedIds);

  return (
    <div className="fixed inset-0 z-[75] grid place-items-center bg-foreground/50 backdrop-blur-sm">
      <div className="w-[560px] overflow-hidden rounded-2xl border border-border bg-card shadow-panel">
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <div className="text-sm font-semibold">Link this recording to an existing meeting?</div>
          <button
            onClick={onClose}
            className="ml-auto grid h-8 w-8 place-items-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground"
            aria-label="Close"
            title="Close"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-4">
          <div className="relative">
            <Search
              size={14}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search previous meetings"
              className="h-10 w-full rounded-xl border border-border bg-background pl-9 pr-3 text-sm outline-none focus:border-primary"
            />
          </div>

          {error && (
            <div className="mt-3 rounded-xl p-3">
              <div className="flex items-start gap-2 text-destructive">
                <div className="text-xs leading-relaxed">{error}</div>
              </div>
            </div>
          )}

          <div className="mt-4 max-h-[320px] space-y-2 overflow-auto">
            {filtered.map((m) => {
              const selected = selectedSet.has(m.id);
              return (
                <button
                  key={m.id}
                  onClick={() => onToggle(m.id)}
                  className={`flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left transition ${
                    selected
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/40 hover:bg-secondary/40"
                  }`}
                >
                  <span
                    className={`grid h-5 w-5 place-items-center rounded-md border ${
                      selected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-transparent"
                    }`}
                  >
                    <Check size={14} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium text-foreground">{m.title}</div>
                    <div className="mt-0.5 text-xs text-muted-foreground">Previous meeting</div>
                  </div>
                </button>
              );
            })}

            {filtered.length === 0 && (
              <div className="rounded-xl border border-border bg-background p-4 text-sm text-muted-foreground">
                No meetings found.
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-border px-4 py-3">
          <button
            onClick={onSkip}
            className="rounded-lg px-3 py-2 text-xs font-semibold text-muted-foreground hover:bg-secondary"
          >
            Skip
          </button>
          <div
            onClick={onStart}
            className={`${selectedIds.length === 0 ? "cursor-not-allowed" : ""}`}
          >
            <button
              disabled={selectedIds.length === 0}
              className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition hover:brightness-110 disabled:pointer-events-none disabled:opacity-50"
            >
              Start Recording
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

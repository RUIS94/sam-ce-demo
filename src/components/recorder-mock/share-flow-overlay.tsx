import { Info, LoaderCircle, TriangleAlert } from "lucide-react";

import { SourcePicker } from "./source-picker";

type ShareFlowOverlayProps = {
  pickerOpen: boolean;
  shareTabAudio: boolean;
  onShareTabAudioChange: (value: boolean) => void;
  error: string | null;
  selectedMeetingTitles: string[];
  onOpenPicker: () => void;
  onExit: () => void;
  onShare: (payload: { label: string; shareTabAudio: boolean }) => void;
};

export function ShareFlowOverlay({
  pickerOpen,
  shareTabAudio,
  onShareTabAudioChange,
  error,
  selectedMeetingTitles,
  onOpenPicker,
  onExit,
  onShare,
}: ShareFlowOverlayProps) {
  return (
    <div className="fixed inset-0 z-[75] bg-foreground/50 backdrop-blur-sm">
      <div className="grid h-full place-items-center px-4">
        <div className="w-full max-w-[420px] rounded-2xl border border-border bg-card p-4 shadow-panel">
          <div className="flex items-start gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary">
              <Info size={18} />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold leading-relaxed text-foreground">
                By using the recording, you confirm that all participants have given their consent.
              </div>
              <div className="mt-3 text-xs leading-relaxed text-muted-foreground">
                Select either a tab or your entire screen, and then share the audio in the next
                popup as shown below.
              </div>
            </div>
          </div>

          <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(246,244,255,0.96))] p-3">
            <div className="rounded-xl border border-border/70 bg-background/90 p-3 shadow-sm">
              <div className="flex items-center gap-2 border-b border-border pb-2">
                <div className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <div className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <div className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <div className="ml-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Chrome Share Audio Guide
                </div>
              </div>

              <div className="mt-3 flex items-center gap-2">
                <span className="rounded-full bg-primary/10 px-2 py-1 text-[10px] font-semibold text-primary">
                  Tab
                </span>
                <span className="rounded-full bg-secondary px-2 py-1 text-[10px] text-muted-foreground">
                  Window
                </span>
                <span className="rounded-full bg-secondary px-2 py-1 text-[10px] text-muted-foreground">
                  Screen
                </span>
              </div>

              <div className="mt-3 grid gap-2">
                <div className="rounded-lg border border-primary/30 bg-primary/5 p-2">
                  <div className="mb-2 aspect-video rounded-md bg-[linear-gradient(135deg,rgba(122,93,255,0.12),rgba(122,93,255,0.02))]" />
                  <div className="text-[11px] font-medium text-foreground">
                    Choose a tab or your entire screen
                  </div>
                </div>

                <div className="guide-audio-row rounded-lg border border-border bg-background px-3 py-2">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] font-medium text-foreground">
                      Also share tab audio
                    </span>
                    <span className="guide-audio-toggle relative h-5 w-9 rounded-full bg-muted">
                      <span className="guide-audio-knob absolute left-[2px] top-[2px] h-4 w-4 rounded-full bg-white shadow-sm" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {selectedMeetingTitles.length > 0 && (
            <div className="mt-4 rounded-xl border border-border bg-background p-3">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Linked meetings
              </div>
              <div className="mt-2 space-y-1">
                {selectedMeetingTitles.slice(0, 4).map((t) => (
                  <div key={t} className="truncate text-xs text-foreground">
                    {t}
                  </div>
                ))}
                {selectedMeetingTitles.length > 4 && (
                  <div className="text-xs text-muted-foreground">
                    +{selectedMeetingTitles.length - 4} more
                  </div>
                )}
              </div>
            </div>
          )}

          {error && (
            <div className="mt-4 rounded-xl border border-destructive/30 bg-destructive/10 p-3">
              <div className="flex items-start gap-2 text-destructive">
                <TriangleAlert size={16} className="mt-0.5" />
                <div className="text-xs leading-relaxed">{error}</div>
              </div>
            </div>
          )}

          <div className="mt-4 flex flex-col gap-2">
            <button
              onClick={onOpenPicker}
              disabled={pickerOpen}
              className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-primary px-3 text-xs font-semibold text-primary-foreground hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-90"
            >
              {pickerOpen ? (
                <>
                  <LoaderCircle size={14} className="animate-spin" />
                  <span>Initiating Recording.....</span>
                </>
              ) : (
                <span>Start recording</span>
              )}
            </button>
            <button
              onClick={onExit}
              className="h-9 rounded-lg px-3 text-xs font-semibold text-muted-foreground hover:bg-secondary"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>

      {pickerOpen && (
        <SourcePicker
          embedded
          shareTabAudio={shareTabAudio}
          onShareTabAudioChange={onShareTabAudioChange}
          onCancel={onExit}
          onShare={onShare}
        />
      )}

      <style>{`
        @keyframes guidePulse {
          0%, 20% { box-shadow: 0 0 0 0 rgba(122, 93, 255, 0); }
          35% { box-shadow: 0 0 0 6px rgba(122, 93, 255, 0.12); }
          55%, 100% { box-shadow: 0 0 0 0 rgba(122, 93, 255, 0); }
        }

        @keyframes guideToggle {
          0%, 22% {
            background: oklch(0.92 0.01 265);
          }
          32%, 100% {
            background: oklch(0.58 0.22 275);
          }
        }

        @keyframes guideKnob {
          0%, 22% {
            transform: translateX(0);
          }
          32%, 100% {
            transform: translateX(16px);
          }
        }

        .guide-audio-row {
          animation: guidePulse 2.8s ease-in-out infinite;
        }

        .guide-audio-toggle {
          animation: guideToggle 2.8s ease-in-out infinite;
        }

        .guide-audio-knob {
          animation: guideKnob 2.8s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

import { Info, LoaderCircle, TriangleAlert } from "lucide-react";

import { SourcePicker } from "./source-picker";

type ShareFlowOverlayProps = {
  pickerOpen: boolean;
  shareTabAudio: boolean;
  onShareTabAudioChange: (value: boolean) => void;
  error: string | null;
  selectedMeetingTitles: string[];
  onOpenPicker: () => void;
  onClosePicker: () => void;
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
  onClosePicker,
  onExit,
  onShare,
}: ShareFlowOverlayProps) {
  return (
    <div className="fixed inset-0 z-[75] bg-foreground/50 backdrop-blur-sm">
      <div className="grid h-full place-items-center px-4">
        <div className="w-full max-w-[720px] rounded-2xl border border-border bg-card p-5 shadow-panel">
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-3 mt-4 items-center justify-center">
              <div className="min-w-0">
                <div className="text-sm leading-relaxed text-gray-600">
                  By using the recording, you confirm that all participants have given their
                  consent.
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-center gap-4">
              {pickerOpen ? (
                <div className="inline-flex h-9 min-w-[280px] items-center justify-center gap-2 rounded-lg bg-secondary px-4 text-xs font-semibold text-muted-foreground">
                  <LoaderCircle size={14} className="animate-spin" />
                  <span>Initiating Recording.....</span>
                </div>
              ) : (
                <>
                  <button
                    onClick={onOpenPicker}
                    className="inline-flex h-9 min-w-[260px] items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm text-primary-foreground hover:brightness-110"
                  >
                    Start recording
                  </button>
                  <button
                    onClick={onExit}
                    className="inline-flex h-9 min-w-[260px] items-center justify-center rounded-full border border-border bg-background px-4 text-sm text-muted-foreground hover:bg-secondary"
                  >
                    Cancel
                  </button>
                </>
              )}
            </div>

            {error && (
              <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-3">
                <div className="flex items-start gap-2 text-destructive">
                  <TriangleAlert size={16} className="mt-0.5" />
                  <div className="text-xs leading-relaxed">{error}</div>
                </div>
              </div>
            )}

            <div className="text-sm leading-relaxed text-green-600 mt-4">
              Select either a tab or your entire screen, and then share the audio in the next popup
              as shown below.
            </div>

            <div className="mt-8 flex justify-center px-1">
              <div className="origin-top scale-[0.94]">
                <div className="w-[590px] overflow-hidden rounded-2xl border border-[#c8c8c8] bg-[#f3f3f3] shadow-[0_24px_70px_-18px_rgba(0,0,0,0.2)]">
                  <div className="px-5 py-4">
                    <div className="text-[13px] font-medium text-[#202124]">
                      Choose what to share with SAM.Coach Meeting Recorder
                    </div>
                    <div className="mt-2 text-[11px] text-[#4f4f4f]">
                      The site will be able to see the contents of your screen
                    </div>
                  </div>

                  <div className="flex border-b border-[#d7d7d7] px-5">
                    <span className="relative px-10 py-3 text-[12px] font-medium text-muted-foreground">
                      Chrome tab
                    </span>
                    <span className="relative px-10 py-3 text-[12px] font-medium text-[#1758e8]">
                      Window
                      <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#1758e8]" />
                    </span>
                    <span className="relative px-10 py-3 text-[12px] font-medium text-muted-foreground">
                      Entire screen
                    </span>
                  </div>

                  <div className="px-5 py-4">
                    <div className="relative rounded-[10px] bg-[#dde5f1] p-4">
                      <div className="grid grid-cols-2 gap-4">
                        {["Google Chrome", "Slack"].map((name, index) => (
                          <div
                            key={name}
                            className={`rounded-[10px] border p-3 ${
                              index === 0
                                ? "guide-win-selected border-[#b9d1ff] bg-white shadow-[inset_0_0_0_1px_rgba(23,88,232,0.12)]"
                                : "border-transparent bg-[#f8f8f8]"
                            }`}
                          >
                            <div className="rounded-lg border border-[#d8dfea] bg-white p-2">
                              <div className="aspect-[16/10] rounded-md bg-[linear-gradient(180deg,#f3f6fb_0%,#d7e2f3_100%)] p-2">
                                <div className="flex items-center gap-1.5 border-b border-[#d6dce7] pb-1.5">
                                  <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
                                  <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
                                  <span className="h-2 w-2 rounded-full bg-[#28c840]" />
                                </div>
                                <div className="mt-2 rounded-md bg-white/80 p-2">
                                  <div className="mb-2 h-14 rounded-md bg-[#c8d8f2]" />
                                  <div className="space-y-1">
                                    <div className="h-2 rounded bg-[#d6dce7]" />
                                    <div className="h-2 w-4/5 rounded bg-[#d6dce7]" />
                                    <div className="h-2 w-3/5 rounded bg-[#d6dce7]" />
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="mt-3 truncate text-[12px] text-[#1f1f1f]">{name}</div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 border-t border-[#c9d3e3] pt-3">
                        <div className="flex items-center justify-between gap-3 text-[12px] text-[#1f1f1f]">
                          <span>Also share system audio</span>
                          <span className="guide-audio-toggle relative h-5 w-10 rounded-full bg-muted">
                            <span className="guide-audio-knob absolute left-[2px] top-[2px] h-4 w-4 rounded-full bg-white shadow-sm" />
                          </span>
                        </div>
                      </div>

                      <span className="guide-cursor" aria-hidden="true">
                        <svg viewBox="0 0 24 24" className="guide-cursor-icon">
                          <path
                            d="M5 3.5V18.5L9.4 14.8L12.1 21L14.6 19.9L12 13.8H18L5 3.5Z"
                            fill="white"
                            stroke="#1f2937"
                            strokeWidth="1.5"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>

                      <span className="guide-ripple guide-ripple-window" aria-hidden="true" />
                      <span className="guide-ripple guide-ripple-audio" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {selectedMeetingTitles.length > 0 && (
              <div className="rounded-xl border border-border bg-background p-3">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Linked meetings
                </div>
                <div className="mt-2 space-y-1">
                  {selectedMeetingTitles.slice(0, 6).map((t) => (
                    <div key={t} className="truncate text-xs text-foreground">
                      {t}
                    </div>
                  ))}
                  {selectedMeetingTitles.length > 6 && (
                    <div className="text-xs text-muted-foreground">
                      +{selectedMeetingTitles.length - 6} more
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {pickerOpen && (
        <SourcePicker
          embedded
          shareTabAudio={shareTabAudio}
          onShareTabAudioChange={onShareTabAudioChange}
          onCancel={onClosePicker}
          onShare={onShare}
        />
      )}

      <style>{`
        @keyframes guidePulse {
          0%, 20% { box-shadow: 0 0 0 0 rgba(122, 93, 255, 0); }
          35% { box-shadow: 0 0 0 6px rgba(122, 93, 255, 0.12); }
          55%, 100% { box-shadow: 0 0 0 0 rgba(122, 93, 255, 0); }
        }

        @keyframes guideCardPulse {
          0%, 20% {
            transform: translateY(0);
            box-shadow: 0 0 0 0 rgba(23, 88, 232, 0);
          }
          35%, 100% {
            transform: translateY(-1px);
            box-shadow: 0 8px 18px -14px rgba(23, 88, 232, 0.45);
          }
        }

        @keyframes guideCursorTravel {
          0%, 8% {
            transform: translate(70px, 120px) scale(0.85);
            opacity: 0;
          }
          16% {
            transform: translate(124px, 171px) scale(1);
            opacity: 1;
          }
          22% {
            transform: translate(124px, 171px) scale(0.92);
            opacity: 1;
          }
          30% {
            transform: translate(124px, 171px) scale(1);
            opacity: 1;
          }
          52% {
            transform: translate(502px, 283px) scale(1);
            opacity: 1;
          }
          58% {
            transform: translate(502px, 283px) scale(0.92);
            opacity: 1;
          }
          66% {
            transform: translate(502px, 283px) scale(1);
            opacity: 1;
          }
          82%, 100% {
            transform: translate(510px, 289px) scale(1.03);
            opacity: 0;
          }
        }

        @keyframes guideTrailGlow {
          0%, 16% {
            opacity: 0;
            transform: scaleX(0.35);
          }
          24%, 34% {
            opacity: 0.95;
            transform: scaleX(1);
          }
          46%, 100% {
            opacity: 0;
            transform: scaleX(1.18);
          }
        }

        @keyframes guideClickRipple {
          0%, 18% {
            opacity: 0;
            transform: scale(0.4);
          }
          26%, 34% {
            opacity: 0.9;
            transform: scale(1);
          }
          46%, 100% {
            opacity: 0;
            transform: scale(2.2);
          }
        }

        @keyframes guideWindowPill {
          0%, 18% {
            border-color: rgba(255, 255, 255, 0.7);
            box-shadow: 0 0 0 0 rgba(23, 88, 232, 0);
          }
          24%, 38% {
            border-color: rgba(23, 88, 232, 0.28);
            box-shadow: 0 0 0 3px rgba(23, 88, 232, 0.12);
          }
          44%, 100% {
            border-color: rgba(255, 255, 255, 0.7);
            box-shadow: 0 0 0 0 rgba(23, 88, 232, 0);
          }
        }

        @keyframes guideArrowFade {
          0%, 20% {
            opacity: 0.35;
          }
          35%, 100% {
            opacity: 1;
          }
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

        .guide-step-card {
          animation: guideCardPulse 2.8s ease-in-out infinite;
        }

        .guide-window-card {
          animation: guideWindowPill 2.8s ease-in-out infinite;
        }

        .guide-win-selected {
          animation: guideWindowPill 2.8s ease-in-out infinite;
        }

        .guide-arrow {
          animation: guideArrowFade 2.8s ease-in-out infinite;
        }

        .guide-cursor {
          position: absolute;
          width: 24px;
          height: 24px;
          pointer-events: none;
          z-index: 1;
          top: 0;
          left: 0;
          animation: guideCursorTravel 2.8s ease-in-out infinite;
        }

        .guide-cursor-icon {
          width: 24px;
          height: 24px;
          display: block;
          filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.22));
        }

        .guide-cursor::before {
          content: "";
          position: absolute;
          top: 12px;
          left: -54px;
          width: 56px;
          height: 4px;
          border-radius: 999px;
          background: linear-gradient(
            90deg,
            rgba(23, 88, 232, 0),
            rgba(23, 88, 232, 0.12) 35%,
            rgba(95, 154, 255, 0.65) 100%
          );
          transform-origin: right center;
          filter: blur(1.4px);
          pointer-events: none;
          animation: guideTrailGlow 2.8s ease-in-out infinite;
        }

        .guide-ripple {
          position: absolute;
          width: 34px;
          height: 34px;
          border-radius: 999px;
          border: 2px solid rgba(95, 154, 255, 0.55);
          opacity: 0;
          pointer-events: none;
          z-index: 0;
        }

        .guide-ripple-window {
          left: 112px;
          top: 158px;
          animation: guideClickRipple 2.8s ease-in-out infinite;
        }

        .guide-ripple-audio {
          left: 490px;
          top: 270px;
          animation: guideClickRipple 2.8s ease-in-out infinite;
          animation-delay: 1.2s;
        }

        .guide-audio-toggle {
          animation: guideToggle 2.8s ease-in-out infinite;
          animation-delay: 1.2s;
        }

        .guide-audio-knob {
          animation: guideKnob 2.8s ease-in-out infinite;
          animation-delay: 1.2s;
        }
      `}</style>
    </div>
  );
}

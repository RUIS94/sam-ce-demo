import {
  AppWindow,
  AudioLines,
  BriefcaseBusiness,
  Chrome,
  FileText,
  Linkedin,
  Monitor,
  Sparkles,
  Star,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";

import { LOGO } from "./constants";
import { useDraggable } from "./use-draggable";

type SourcePickerProps = {
  embedded?: boolean;
  onCancel: () => void;
  onShare: (payload: { label: string; shareTabAudio: boolean }) => void;
  shareTabAudio: boolean;
  onShareTabAudioChange: (value: boolean) => void;
};

export function SourcePicker({
  embedded,
  onCancel,
  onShare,
  shareTabAudio,
  onShareTabAudioChange,
}: SourcePickerProps) {
  const [tab, setTab] = useState<"tab" | "window" | "screen">("tab");
  const [selected, setSelected] = useState<string | null>(null);
  const { pos, onMouseDown } = useDraggable({
    x: typeof window !== "undefined" ? Math.max(24, window.innerWidth / 2 + 120) : 700,
    y: typeof window !== "undefined" ? Math.max(24, window.innerHeight / 2 - 220) : 140,
  });

  useEffect(() => {
    onShareTabAudioChange(tab === "tab");
  }, [onShareTabAudioChange, tab]);

  const options: Record<string, { label: string; icon: ReactNode; previewLabel: string }[]> = {
    tab: [
      {
        label: "SAM",
        icon: (
          <span className="grid h-4 w-4 place-items-center rounded bg-primary/10">
            <img src={LOGO} alt="" className="h-3 w-3 rounded-full" />
          </span>
        ),
        previewLabel: "Select a tab to share",
      },
      {
        label: "LinkedIn",
        icon: <Linkedin size={14} className="text-[#0A66C2]" />,
        previewLabel: "LinkedIn applicant details",
      },
      {
        label: "Google",
        icon: <Chrome size={14} className="text-primary" />,
        previewLabel: "SAM workspace",
      },
      {
        label: "Jira",
        icon: <BriefcaseBusiness size={14} className="text-[#1F6FEB]" />,
        previewLabel: "Jira backlog board",
      },
    ],
    window: [
      {
        label: "Google Chrome",
        icon: <AppWindow size={14} />,
        previewLabel: "Select a window to share",
      },
      { label: "Slack", icon: <AppWindow size={14} />, previewLabel: "Slack window" },
    ],
    screen: [
      {
        label: "Entire Screen",
        icon: <Monitor size={14} />,
        previewLabel: "Select a screen to share",
      },
    ],
  };

  const activeOption = options[tab].find((option) => option.label === selected) ?? null;
  const usesThumbnailLayout = tab === "window" || tab === "screen";
  const audioLabel = tab === "tab" ? "Also share tab audio" : "Also share system audio";

  const dialog = (
    <div className="flex h-[620px] w-[620px] flex-col overflow-hidden rounded-[22px] border border-[#c8c8c8] bg-[#f3f3f3] shadow-[0_24px_70px_-18px_rgba(0,0,0,0.35)]">
      <div
        onMouseDown={embedded ? onMouseDown : undefined}
        className={`px-5 py-4 ${embedded ? "cursor-grab select-none active:cursor-grabbing" : ""}`}
      >
        <div>
          <div className="text-[14px] font-medium text-[#202124]">
            Choose what to share with SAM.Coach Meeting Recorder
          </div>
          <div className="mt-2 text-[11px] text-[#4f4f4f]">
            The site will be able to see the contents of your screen
          </div>
        </div>
      </div>

      <div className="flex border-b border-[#d7d7d7] px-5">
        {(["tab", "window", "screen"] as const).map((key) => (
          <button
            key={key}
            onClick={() => {
              setTab(key);
              setSelected(null);
            }}
            className={`relative px-14 py-3 text-[12px] font-medium transition ${
              tab === key ? "text-[#1758e8]" : "text-[#3f3f3f] hover:text-[#1f1f1f]"
            }`}
          >
            {key === "tab" ? "Chrome tab" : key === "window" ? "Window" : "Entire screen"}
            {tab === key && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#1758e8]" />}
          </button>
        ))}
      </div>

      <div className="min-h-0 flex-1 px-5 py-4">
        <div className="flex h-full flex-col rounded-[10px] bg-[#dde5f1] p-4">
          <div className="min-h-0 flex-1">
            {usesThumbnailLayout ? (
              <div className="grid h-full content-start grid-cols-2 gap-4">
                {options[tab].map((option) => (
                  <button
                    key={option.label}
                    onClick={() => setSelected(option.label)}
                    className={`rounded-[10px] border p-3 text-left transition ${
                      selected === option.label
                        ? "border-[#b9d1ff] bg-white shadow-[inset_0_0_0_1px_rgba(23,88,232,0.12)]"
                        : "border-transparent bg-[#f8f8f8] hover:border-[#d4e2ff]"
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
                    <div className="mt-3 flex items-center gap-2 text-[12px] text-[#1f1f1f]">
                      <span className="shrink-0 text-[#5b5b5b]">{option.icon}</span>
                      <span className="truncate">{option.label}</span>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="grid h-full grid-cols-[300px_1fr] gap-4">
                <div className="h-[308px] overflow-auto rounded-lg bg-[#f8f8f8] p-2">
                  <div className="space-y-1">
                    {options[tab].map((option) => (
                      <button
                        key={option.label}
                        onClick={() => setSelected(option.label)}
                        className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-[12px] transition ${
                          selected === option.label
                            ? "border border-[#d4e2ff] bg-[#ffffff] text-[#1f1f1f] shadow-[inset_0_0_0_1px_rgba(23,88,232,0.12)]"
                            : "text-[#1f1f1f] hover:bg-[#ececec]"
                        }`}
                      >
                        <span className="shrink-0 text-[#5b5b5b]">{option.icon}</span>
                        <span className="truncate">{option.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="h-[308px]">
                  <div className="grid h-[134px] place-items-center rounded-lg bg-[#c8d8f2] text-center text-[12px] text-[#102341]">
                    <div className="px-6">
                      {activeOption?.previewLabel ?? "Select a tab to share"}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="mt-4 border-t border-[#c9d3e3] pt-3">
            <label className="flex items-center gap-2 text-[12px] text-[#1f1f1f]">
              <AudioLines size={16} className="text-[#4f4f4f]" />
              <span>{audioLabel}</span>
              <button
                type="button"
                onClick={() => onShareTabAudioChange(!shareTabAudio)}
                className={`relative ml-auto h-5 w-10 rounded-full transition ${
                  shareTabAudio ? "bg-[#1758e8]" : "bg-[#b9b9b9]"
                }`}
                aria-label={`Toggle ${audioLabel}`}
                aria-pressed={shareTabAudio}
              >
                <span
                  className={`absolute top-[2px] h-4 w-4 rounded-full bg-white shadow-sm transition ${
                    shareTabAudio ? "left-[22px]" : "left-[2px]"
                  }`}
                />
              </button>
            </label>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 px-5 pb-5">
        <button
          disabled={!selected}
          onClick={() =>
            selected &&
            onShare({
              label: selected,
              shareTabAudio,
            })
          }
          className="h-10 rounded-full bg-[#e1e1e1] px-6 text-[12px] font-medium text-[#9d9d9d] transition enabled:border enabled:border-[#c7dafd] enabled:bg-[#e8f0fe] enabled:text-[#1758e8] enabled:hover:bg-[#dce9ff]"
        >
          Share
        </button>
        <button
          onClick={onCancel}
          className="h-10 rounded-full border-2 border-[#1758e8] bg-transparent px-6 text-[12px] font-medium text-[#1758e8] hover:bg-[#edf3ff]"
        >
          Cancel
        </button>
      </div>
    </div>
  );

  if (embedded) {
    return (
      <div className="fixed z-[90]" style={{ left: pos.x, top: pos.y }}>
        {dialog}
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-foreground/40 backdrop-blur-sm">
      {dialog}
    </div>
  );
}

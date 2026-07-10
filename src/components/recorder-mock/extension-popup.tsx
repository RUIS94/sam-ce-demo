import type { ReactNode } from "react";
import {
  Apple,
  Bell,
  CheckCircle2,
  HelpCircle,
  History,
  LoaderCircle,
  LogOut,
  Mic,
  MicOff,
  Minus,
  MoreVertical,
  Pause,
  PictureInPicture2,
  Play,
  RotateCcw,
  Settings,
  Square,
  Trash2,
  User,
  Video,
  X,
} from "lucide-react";

import { LOGO, MAX_SECONDS } from "./constants";
import type { BarState, QrPlatform } from "./types";
import { formatTime } from "./utils";

type ExtensionPopupProps = {
  recording: boolean;
  paused: boolean;
  seconds: number;
  micOn: boolean;
  uploadStatus: "idle" | "uploading" | "uploaded";
  anchor?: { top: number; right: number };
  barState: BarState;
  onPause: () => void;
  onMic: () => void;
  onStop: () => void;
  onCancel: () => void;
  onPip: () => void;
  onMinimize: () => void;
  onClose: () => void;
  onOpenHistory: () => void;
  onUpgrade: () => void;
  onMore: () => void;
  moreOpen: boolean;
  onQR: (platform: QrPlatform) => void;
  onStart: () => void;
  onSignOut: () => void;
  onSettings: () => void;
};

export function ExtensionPopup({
  recording,
  paused,
  seconds,
  micOn,
  uploadStatus,
  anchor,
  barState,
  onPause,
  onMic,
  onStop,
  onCancel,
  onPip,
  onMinimize,
  onClose,
  onOpenHistory,
  onUpgrade,
  onMore,
  moreOpen,
  onQR,
  onStart,
  onSignOut,
  onSettings,
}: ExtensionPopupProps) {
  const showRecordingCard = recording || uploadStatus !== "idle";
  const showUploadState = uploadStatus === "uploading" || uploadStatus === "uploaded";
  const showOnlyStartAction = showUploadState;

  return (
    <div
      className="fixed z-50 w-[300px] overflow-visible rounded-2xl border border-border bg-card shadow-panel"
      style={{
        animation: "popIn 180ms ease-out",
        top: anchor?.top ?? 8,
        right: anchor?.right ?? 24,
      }}
    >
      <div className="flex items-center gap-2.5 px-3.5 py-3">
        <img src={LOGO} alt="SAM" className="h-8 w-8 rounded-full" />
        <div className="min-w-0 flex-1">
          <div className="truncate text-[13px] font-semibold text-foreground">Alex Morgan</div>
          <div className="truncate text-[10.5px] text-muted-foreground">alex@company.com</div>
        </div>
        <IconBtn label="Close" onClick={onClose}>
          <X size={15} />
        </IconBtn>
      </div>

      <div className="px-3.5 pt-3">
        <button
          onClick={onOpenHistory}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-secondary/70 px-3 py-2 text-[12px]/none font-medium text-foreground transition hover:bg-secondary"
        >
          <History size={14} className="shrink-0 self-center text-primary" />
          <span className="self-center leading-none">View Transcript History</span>
        </button>
      </div>

      <div className="px-3.5 pt-3">
        <div className="rounded-2xl bg-white p-3.5">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-3">
              <div className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
                Pro
              </div>
              <div className="flex shrink-0 items-baseline gap-1 whitespace-nowrap text-right">
                <span className="text-[13px] font-semibold text-primary">4h 12m</span>
                <span className="text-[10.5px] text-muted-foreground">of 10h left</span>
              </div>
            </div>
          </div>

          <div className="mt-3 h-2 overflow-hidden rounded-full bg-[oklch(0.94_0.01_260)]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary via-primary to-accent"
              style={{ width: "42%" }}
            />
          </div>

          <div className="mt-3 text-center">
            <p className="text-[10.5px] leading-relaxed text-muted-foreground">
              Your subscription allows <b className="text-foreground">10 hours</b> recording time.
              <button
                onClick={onUpgrade}
                className="ml-1 inline-flex shrink-0 align-baseline text-[10.5px] font-semibold text-accent underline-offset-2 hover:underline"
              >
                Upgrade
              </button>
            </p>
          </div>
        </div>
        {showRecordingCard && (
          <div className={`mt-3 rounded-xl p-3 ${paused ? "bg-secondary/70" : "bg-secondary/70"}`}>
            {showUploadState ? (
              <>
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                      uploadStatus === "uploading"
                        ? "bg-primary/10 text-primary"
                        : "bg-[oklch(0.68_0.15_155/0.14)] text-[oklch(0.68_0.15_155)]"
                    }`}
                  >
                    {uploadStatus === "uploading" ? (
                      <LoaderCircle size={11} className="animate-spin" />
                    ) : (
                      <CheckCircle2 size={11} />
                    )}
                    {uploadStatus === "uploading" ? "Uploading" : "Uploaded"}
                  </span>
                </div>
                <div className="mt-3 rounded-xl border border-white/70 bg-white/80 px-3 py-3">
                  <div className="text-[12px] font-semibold text-foreground">
                    {uploadStatus === "uploading"
                      ? "Saving your recovered recording..."
                      : "Upload successful"}
                  </div>
                  <div className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                    {uploadStatus === "uploading"
                      ? "SAM is syncing the interrupted file in the background."
                      : "Your recording has been uploaded and is ready to review."}
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${paused ? "bg-[oklch(0.75_0.17_57.6/0.16)] text-[oklch(0.75_0.17_57.6)]" : "bg-destructive/10 text-destructive"}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${paused ? "bg-[oklch(0.75_0.17_57.6)]" : "bg-destructive"} ${paused ? "" : "animate-pulse"}`}
                    />
                    {paused ? "Paused" : "Recording"}
                  </span>
                  <span className="font-mono text-[15px] font-semibold text-foreground tabular-nums">
                    {formatTime(seconds)}
                    <span className="ml-1 text-[12px] font-normal text-muted-foreground">
                      / {formatTime(MAX_SECONDS)}
                    </span>
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button
                    onClick={onPause}
                    className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-[12px] font-semibold transition ${
                      paused
                        ? "bg-[oklch(0.68_0.15_155/0.12)] text-[oklch(0.68_0.15_155)] hover:bg-[oklch(0.68_0.15_155/0.2)]"
                        : "bg-[oklch(0.75_0.17_57.6/0.16)] text-[oklch(0.75_0.17_57.6)] hover:bg-[oklch(0.75_0.17_57.6/0.24)]"
                    }`}
                  >
                    {paused ? <Play size={13} /> : <Pause size={13} />}
                    {paused ? "Resume" : "Pause"}
                  </button>
                  <button
                    onClick={onStop}
                    className="flex items-center justify-center gap-1.5 rounded-lg bg-destructive py-2 text-[12px] font-semibold text-destructive-foreground transition hover:brightness-110"
                  >
                    <Square size={11} className="fill-current" />
                    Stop
                  </button>
                </div>
                <div className="mt-4 flex items-center justify-between gap-2">
                  <button
                    onClick={onMic}
                    title={micOn ? "Mute" : "Unmute"}
                    className="grid h-9 w-9 place-items-center rounded-lg text-foreground transition hover:bg-secondary/70"
                  >
                    {micOn ? <Mic size={15} /> : <MicOff size={15} />}
                  </button>
                  <button
                    onClick={onCancel}
                    title="Delete"
                    className="grid h-9 w-9 place-items-center rounded-lg text-foreground transition hover:bg-secondary/70"
                  >
                    <Trash2 size={15} />
                  </button>
                  <button
                    onClick={onPip}
                    title="Picture in Picture"
                    className="grid h-9 w-9 place-items-center rounded-lg text-foreground transition hover:bg-secondary/70"
                  >
                    <PictureInPicture2 size={15} />
                  </button>
                  <button
                    onClick={onMinimize}
                    title={barState === "minimized" ? "Show floating bar" : "Minimize"}
                    className="grid h-9 w-9 place-items-center rounded-lg text-foreground transition hover:bg-secondary/70"
                  >
                    {barState === "minimized" ? <RotateCcw size={15} /> : <Minus size={15} />}
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <div className="p-3.5">
        {!recording && (
          <button
            onClick={onStart}
            className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-[oklch(0.62_0.22_285)] px-4 py-2.5 text-[13px] font-semibold text-primary-foreground transition hover:brightness-110"
          >
            <Video size={14} />
            Start Recording
          </button>
        )}
        <div
          className={`mt-4 flex items-center justify-center gap-1 text-center text-[11px] ${
            showOnlyStartAction ? "text-muted-foreground" : ""
          }`}
        >
          <span className={showOnlyStartAction ? "" : "text-accent"}>
            Record In-Person Meetings
          </span>
          <span className={showOnlyStartAction ? "" : "text-accent"}>Get SAM Mobile</span>
        </div>
        {!showOnlyStartAction && (
          <div className="mt-2.5 grid w-full grid-cols-3 gap-2">
            <div className="flex flex-col items-center justify-center gap-1">
              <IconBtn label="Android" onClick={() => onQR("android")} className="p-0">
                <svg
                  viewBox="-0.5 -0.5 16 16"
                  width="24"
                  height="24"
                  className="fill-current stroke-current"
                  strokeWidth="1"
                  strokeMiterlimit="10"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M7.5 5.1a6.5625 6.5625 0 0 1 6.5625 6.5625v0.625h-13.125v-0.625A6.5625 6.5625 0 0 1 7.5 5.1Z"
                    fill="none"
                  />
                  <path
                    d="M3.9250000000000003 9.275a0.59375 0.59375 0 1 0 1.1875 0 0.59375 0.59375 0 1 0 -1.1875 0"
                    fill="currentColor"
                  />
                  <path
                    d="M9.8875 9.275a0.59375 0.59375 0 1 0 1.1875 0 0.59375 0.59375 0 1 0 -1.1875 0"
                    fill="currentColor"
                  />
                  <path d="m2.13125 2.11875 1.7874999999999999 3.5749999999999997" fill="none" />
                  <path d="m12.86875 2.11875 -1.7874999999999999 3.5749999999999997" fill="none" />
                </svg>
              </IconBtn>
              <span className="text-[10px] text-muted-foreground">Android</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-1">
              <IconBtn label="iOS" onClick={() => onQR("apple")} className="p-0">
                <Apple size={24} />
              </IconBtn>
              <span className="text-[10px] text-muted-foreground">Apple</span>
            </div>
            <div className="relative flex flex-col items-center justify-center gap-1">
              <IconBtn label="More" onClick={onMore} active={moreOpen} className="p-0">
                <MoreVertical size={24} />
              </IconBtn>
              <span className="text-[10px] text-muted-foreground">More</span>
              {moreOpen && (
                <div className="absolute right-0 top-full z-10 mt-1 w-44 overflow-hidden rounded-lg border border-border bg-popover py-1 text-xs shadow-panel">
                  <MenuItem icon={<User size={13} />} onClick={onSettings}>
                    Account
                  </MenuItem>
                  <MenuItem icon={<Settings size={13} />} onClick={onSettings}>
                    Settings
                  </MenuItem>
                  <MenuItem icon={<Bell size={13} />} onClick={onSettings}>
                    Notifications
                  </MenuItem>
                  <MenuItem icon={<HelpCircle size={13} />} onClick={onSettings}>
                    Help & Support
                  </MenuItem>
                  <div className="my-1 h-px bg-border" />
                  <MenuItem icon={<LogOut size={13} />} onClick={onSignOut} destructive>
                    Sign out
                  </MenuItem>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {showRecordingCard && <div className="h-3.5" />}

      <style>{`@keyframes popIn { from { opacity:0; transform: translateY(-6px) scale(.98); } to { opacity:1; transform: none; } }`}</style>
    </div>
  );
}

function IconBtn({
  children,
  onClick,
  label,
  active,
  className,
}: {
  children: ReactNode;
  onClick?: () => void;
  label: string;
  active?: boolean;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition hover:bg-secondary hover:text-foreground ${active ? "bg-secondary text-foreground" : ""} ${className ?? ""}`.trim()}
    >
      {children}
    </button>
  );
}

function MenuItem({
  icon,
  children,
  onClick,
  destructive,
}: {
  icon: ReactNode;
  children: ReactNode;
  onClick?: () => void;
  destructive?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-2 px-3 py-2 text-left hover:bg-secondary ${destructive ? "text-destructive" : "text-foreground"}`}
    >
      <span className="opacity-70">{icon}</span>
      {children}
    </button>
  );
}

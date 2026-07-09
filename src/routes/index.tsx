import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  X,
  History,
  Smartphone,
  Apple,
  MoreVertical,
  Mic,
  MicOff,
  Play,
  Pause,
  Square,
  Trash2,
  Settings,
  PictureInPicture2,
  Minus,
  Video,
  Monitor,
  AppWindow,
  Chrome,
  Lock,
  ArrowLeft,
  RotateCcw,
  LogOut,
  User,
  Bell,
  HelpCircle,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SAM — Chrome Extension Mock" },
      { name: "description", content: "Interactive mock of the SAM Chrome extension and floating recorder bar." },
    ],
  }),
  component: Index,
});

const LOGO = "/logo.png";
const MAX_SECONDS = 60 * 60; // 1h max for this session

type BarState = "hidden" | "docked" | "minimized" | "pip";

function formatTime(s: number) {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const pad = (n: number) => n.toString().padStart(2, "0");
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(sec)}` : `${pad(m)}:${pad(sec)}`;
}

function Index() {
  // Extension popup open/closed
  const [popupOpen, setPopupOpen] = useState(true);
  const [moreOpen, setMoreOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState<null | "android" | "apple">(null);
  const [pageToast, setPageToast] = useState<string | null>(null);

  // Recording state
  const [recording, setRecording] = useState(false);
  const [paused, setPaused] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [micOn, setMicOn] = useState(true);
  const [barState, setBarState] = useState<BarState>("hidden");
  const [cancelConfirm, setCancelConfirm] = useState(false);
  const [barSettings, setBarSettings] = useState(false);
  const [sourcePicker, setSourcePicker] = useState(false);

  // Fake browser tab
  const [currentUrl] = useState("https://mail.google.com/mail/u/0/#inbox");

  useEffect(() => {
    if (!recording || paused) return;
    const id = setInterval(() => {
      setSeconds((s) => {
        if (s + 1 >= MAX_SECONDS) {
          setRecording(false);
          setBarState("hidden");
          return s;
        }
        return s + 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [recording, paused]);

  const showToast = (msg: string) => {
    setPageToast(msg);
    setTimeout(() => setPageToast(null), 2200);
  };

  const startRecording = (label: string) => {
    setSourcePicker(false);
    setRecording(true);
    setPaused(false);
    setSeconds(0);
    setBarState("docked");
    setPopupOpen(false);
    showToast(`Recording started — ${label}`);
  };

  const stopRecording = () => {
    setRecording(false);
    setPaused(false);
    setBarState("hidden");
    showToast(`Recording saved (${formatTime(seconds)}) to Sam Drive`);
  };

  const cancelRecording = () => {
    setCancelConfirm(false);
    setRecording(false);
    setPaused(false);
    setSeconds(0);
    setBarState("hidden");
    showToast("Recording discarded");
  };

  return (
    <div className="min-h-screen bg-[oklch(0.94_0.01_260)] text-foreground">
      {/* Mock browser chrome */}
      <BrowserChrome
        url={currentUrl}
        onExtClick={() => setPopupOpen((v) => !v)}
        recording={recording}
        paused={paused}
      />

      {/* Fake page under browser */}
      <div className="relative mx-auto max-w-[1400px] px-6 pb-24 pt-6">
        <FakePage />

        {/* Extension popup anchored under toolbar */}
        {popupOpen && (
          <ExtensionPopup
            recording={recording}
            paused={paused}
            seconds={seconds}
            micOn={micOn}
            barState={barState}
            onPause={() => setPaused((v) => !v)}
            onMic={() => setMicOn((v) => !v)}
            onStop={stopRecording}
            onCancel={() => setCancelConfirm(true)}
            onPip={() => setBarState("pip")}
            onMinimize={() => setBarState((v) => (v === "minimized" ? "docked" : "minimized"))}
            onClose={() => setPopupOpen(false)}
            onOpenHistory={() => showToast("Opening Sam Drive → Transcript History…")}
            onUpgrade={() => showToast("Opening Billing → Upgrade plan…")}
            onMore={() => setMoreOpen((v) => !v)}
            moreOpen={moreOpen}
            onQR={(k) => setQrOpen(k)}
            onStart={() => setSourcePicker(true)}
            onSignOut={() => {
              setMoreOpen(false);
              showToast("Signed out");
            }}
            onSettings={() => {
              setMoreOpen(false);
              showToast("Opening Settings…");
            }}
          />
        )}

        {/* Source picker */}
        {sourcePicker && (
          <SourcePicker onCancel={() => setSourcePicker(false)} onPick={startRecording} />
        )}

        {/* QR modal */}
        {qrOpen && (
          <QRModal platform={qrOpen} onClose={() => setQrOpen(null)} />
        )}

        {/* Cancel confirm */}
        {cancelConfirm && (
          <ConfirmModal
            title="Discard recording?"
            body="This will permanently delete the audio captured so far. This action cannot be undone."
            confirmLabel="Discard"
            onCancel={() => setCancelConfirm(false)}
            onConfirm={cancelRecording}
          />
        )}

        {/* Toast */}
        {pageToast && (
          <div className="fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 rounded-full bg-foreground/95 px-4 py-2 text-xs font-medium text-background shadow-bar">
            {pageToast}
          </div>
        )}
      </div>

      {/* Floating bar layers */}
      {barState === "docked" && (
        <FloatingBar
          seconds={seconds}
          paused={paused}
          micOn={micOn}
          onMic={() => setMicOn((v) => !v)}
          onPause={() => setPaused((v) => !v)}
          onStop={stopRecording}
          onCancel={() => setCancelConfirm(true)}
          onSettings={() => setBarSettings((v) => !v)}
          settingsOpen={barSettings}
          onPip={() => setBarState("pip")}
          onMinimize={() => setBarState("minimized")}
        />
      )}
      {barState === "minimized" && (
        <MinimizedPill seconds={seconds} paused={paused} onExpand={() => setBarState("docked")} />
      )}
      {barState === "pip" && (
        <PipWindow
          seconds={seconds}
          paused={paused}
          micOn={micOn}
          onMic={() => setMicOn((v) => !v)}
          onPause={() => setPaused((v) => !v)}
          onStop={stopRecording}
          onCancel={() => setCancelConfirm(true)}
          onExit={() => setBarState("docked")}
        />
      )}
    </div>
  );
}

/* ---------------- Browser Chrome ---------------- */

function BrowserChrome({
  url,
  onExtClick,
  recording,
  paused,
}: {
  url: string;
  onExtClick: () => void;
  recording: boolean;
  paused: boolean;
}) {
  return (
    <div className="sticky top-0 z-40 border-b border-border bg-[oklch(0.97_0.008_260)]/95 backdrop-blur">
      <div className="flex items-center gap-2 px-4 pt-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          Chrome — Mock Preview
        </span>
      </div>
      <div className="flex items-end gap-1 px-4 pt-2">
        <div className="flex min-w-0 max-w-[280px] items-center gap-2 rounded-t-lg bg-background px-3 py-2 text-xs">
          <div className="grid h-4 w-4 place-items-center rounded-sm bg-primary/10 text-primary">
            <Chrome size={11} />
          </div>
          <span className="truncate text-foreground">Inbox — Gmail</span>
          <X size={12} className="text-muted-foreground" />
        </div>
      </div>
      <div className="flex items-center gap-2 border-t border-border bg-background px-4 py-2">
        <button className="grid h-7 w-7 place-items-center rounded-full text-muted-foreground hover:bg-secondary">
          <ArrowLeft size={14} />
        </button>
        <button className="grid h-7 w-7 place-items-center rounded-full text-muted-foreground hover:bg-secondary">
          <RotateCcw size={13} />
        </button>
        <div className="flex flex-1 items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-xs text-muted-foreground">
          <Lock size={12} />
          <span className="truncate">{url}</span>
        </div>
        <button
          onClick={onExtClick}
          className="relative grid h-8 w-8 place-items-center rounded-full border border-transparent transition hover:border-border hover:bg-secondary"
          aria-label="SAM extension"
        >
          <img src={LOGO} alt="SAM" className="h-6 w-6 rounded-full" />
          {recording && (
            <span className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5">
              <span
                className={`absolute inline-flex h-full w-full rounded-full ${paused ? "bg-muted-foreground" : "bg-destructive animate-ping opacity-75"}`}
              />
              <span
                className={`relative inline-flex h-2.5 w-2.5 rounded-full ${paused ? "bg-muted-foreground" : "bg-destructive"}`}
              />
            </span>
          )}
        </button>
      </div>
    </div>
  );
}

/* ---------------- Fake page ---------------- */

function FakePage() {
  return (
    <div className="rounded-2xl border border-border bg-background p-8 shadow-sm">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-primary/70" />
          <div className="flex-1 space-y-2">
            <div className="h-3 w-40 rounded bg-secondary" />
            <div className="h-2 w-64 rounded bg-secondary/70" />
          </div>
        </div>
        <div className="space-y-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 rounded-lg border border-border p-4">
              <div className="h-8 w-8 rounded-full bg-secondary" />
              <div className="flex-1 space-y-2">
                <div className="h-2.5 w-1/3 rounded bg-secondary" />
                <div className="h-2 w-2/3 rounded bg-secondary/60" />
              </div>
              <div className="h-2 w-12 rounded bg-secondary/60" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Extension Popup ---------------- */

function ExtensionPopup({
  recording,
  paused,
  seconds,
  micOn,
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
}: {
  recording: boolean;
  paused: boolean;
  seconds: number;
  micOn: boolean;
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
  onQR: (k: "android" | "apple") => void;
  onStart: () => void;
  onSignOut: () => void;
  onSettings: () => void;
}) {
  return (
    <div
      className="absolute right-6 top-2 z-50 w-[300px] overflow-visible rounded-2xl border border-border bg-card shadow-panel"
      style={{ animation: "popIn 180ms ease-out" }}
    >
      {/* Header */}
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

      {/* History pill */}
      <div className="px-3.5 pt-3">
        <button
          onClick={onOpenHistory}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-secondary/70 px-3 py-2 text-[12px] font-medium text-foreground transition hover:bg-secondary"
        >
          <History size={14} className="text-primary" />
          <span>View Transcript History</span>
        </button>
      </div>

      {/* Recording status and plan usage */}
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
        {recording && (
          <div className={`mt-3 rounded-xl p-3 ${paused ? "bg-[oklch(0.75_0.17_57.6/0.12)]" : "bg-destructive/5"}`}>
            <div className="flex items-center justify-between">
              <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${paused ? "bg-[oklch(0.75_0.17_57.6/0.16)] text-[oklch(0.75_0.17_57.6)]" : "bg-destructive/10 text-destructive"}`}>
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
          </div>
        )}
      </div>

      {/* Start recording and mobile app CTA */}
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
        <div className="mt-4 flex items-center justify-center gap-1 text-center text-[11px]">
          <span className="text-accent">Record In-Person Meetings</span>
          <span className="text-accent">Get SAM Mobile</span>
        </div>
        <div className="mt-2.5 grid w-full grid-cols-3 gap-2">
          <div className="flex flex-col items-center justify-center gap-1">
            <IconBtn label="Android" onClick={() => onQR("android")} className="p-0">
              <svg viewBox="-0.5 -0.5 16 16" width="24" height="24" className="fill-current stroke-current" strokeWidth="1" strokeMiterlimit="10" xmlns="http://www.w3.org/2000/svg">
                <path d="M7.5 5.1a6.5625 6.5625 0 0 1 6.5625 6.5625v0.625h-13.125v-0.625A6.5625 6.5625 0 0 1 7.5 5.1Z" fill="none"></path>
                <path d="M3.9250000000000003 9.275a0.59375 0.59375 0 1 0 1.1875 0 0.59375 0.59375 0 1 0 -1.1875 0" fill="currentColor" />
                <path d="M9.8875 9.275a0.59375 0.59375 0 1 0 1.1875 0 0.59375 0.59375 0 1 0 -1.1875 0" fill="currentColor" />
                <path d="m2.13125 2.11875 1.7874999999999999 3.5749999999999997" fill="none"></path>
                <path d="m12.86875 2.11875 -1.7874999999999999 3.5749999999999997" fill="none"></path>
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
                <MenuItem icon={<User size={13} />} onClick={onSettings}>Account</MenuItem>
                <MenuItem icon={<Settings size={13} />} onClick={onSettings}>Settings</MenuItem>
                <MenuItem icon={<Bell size={13} />} onClick={onSettings}>Notifications</MenuItem>
                <MenuItem icon={<HelpCircle size={13} />} onClick={onSettings}>Help & Support</MenuItem>
                <div className="my-1 h-px bg-border" />
                <MenuItem icon={<LogOut size={13} />} onClick={onSignOut} destructive>
                  Sign out
                </MenuItem>
              </div>
            )}
          </div>
        </div>
      </div>
      {recording && <div className="h-3.5" />}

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
  children: React.ReactNode;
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
  icon: React.ReactNode;
  children: React.ReactNode;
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

/* ---------------- Source Picker ---------------- */

function SourcePicker({ onCancel, onPick }: { onCancel: () => void; onPick: (label: string) => void }) {
  const [tab, setTab] = useState<"tab" | "window" | "screen">("tab");
  const [selected, setSelected] = useState<string | null>(null);

  const options: Record<string, { label: string; icon: React.ReactNode }[]> = {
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
          <div className="ml-auto text-[11px] text-muted-foreground">sam.app wants to record audio</div>
        </div>
        <div className="flex gap-1 border-b border-border px-3 pt-2">
          {(["tab", "window", "screen"] as const).map((k) => (
            <button
              key={k}
              onClick={() => {
                setTab(k);
                setSelected(null);
              }}
              className={`rounded-t-lg px-3 py-2 text-xs font-medium capitalize transition ${
                tab === k
                  ? "bg-background text-foreground border-b-2 border-primary -mb-px"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {k === "tab" ? "Chrome Tab" : k === "window" ? "Window" : "Entire Screen"}
            </button>
          ))}
        </div>
        <div className="grid max-h-[280px] grid-cols-2 gap-3 overflow-auto p-4">
          {options[tab].map((o) => (
            <button
              key={o.label}
              onClick={() => setSelected(o.label)}
              className={`group relative overflow-hidden rounded-xl border p-3 text-left transition ${
                selected === o.label ? "border-primary ring-2 ring-primary/30" : "border-border hover:border-primary/40"
              }`}
            >
              <div className="mb-2 aspect-video w-full rounded-md bg-gradient-to-br from-secondary to-secondary/40" />
              <div className="flex items-center gap-2 text-xs">
                <span className="text-muted-foreground">{o.icon}</span>
                <span className="truncate font-medium">{o.label}</span>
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

/* ---------------- QR Modal ---------------- */

function QRModal({ platform, onClose }: { platform: "android" | "apple"; onClose: () => void }) {
  const url =
    platform === "android"
      ? "https://play.google.com/store/apps/details?id=com.sam.app"
      : "https://apps.apple.com/app/sam/id000000000";
  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-foreground/40 backdrop-blur-sm" onClick={onClose}>
      <div
        className="w-[320px] rounded-2xl border border-border bg-card p-5 text-center shadow-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-1 flex items-center justify-center gap-2 text-sm font-semibold">
          {platform === "android" ? <Smartphone size={16} /> : <Apple size={16} />}
          Get SAM for {platform === "android" ? "Android" : "iOS"}
        </div>
        <p className="mb-4 text-xs text-muted-foreground">Scan with your phone camera to download.</p>
        <div className="mx-auto grid w-fit place-items-center rounded-xl border border-border bg-background p-3">
          <QRCodeSVG value={url} size={168} bgColor="transparent" fgColor="oklch(0.18 0.04 265)" />
        </div>
        <button
          onClick={onClose}
          className="mt-4 w-full rounded-lg bg-secondary py-2 text-xs font-medium hover:bg-secondary/70"
        >
          Close
        </button>
      </div>
    </div>
  );
}

/* ---------------- Confirm Modal ---------------- */

function ConfirmModal({
  title,
  body,
  confirmLabel,
  onCancel,
  onConfirm,
}: {
  title: string;
  body: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[90] grid place-items-center bg-foreground/50 backdrop-blur-sm">
      <div className="w-[360px] rounded-2xl border border-border bg-card p-5 shadow-panel">
        <div className="mb-1 text-sm font-semibold text-foreground">{title}</div>
        <p className="text-xs text-muted-foreground">{body}</p>
        <div className="mt-4 flex justify-end gap-2">
          <button
            onClick={onCancel}
            className="rounded-lg px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-secondary"
          >
            Keep recording
          </button>
          <button
            onClick={onConfirm}
            className="rounded-lg bg-destructive px-3 py-1.5 text-xs font-semibold text-destructive-foreground hover:brightness-110"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Floating bar (draggable) ---------------- */

function useDraggable(initial: { x: number; y: number }) {
  const [pos, setPos] = useState(initial);
  const dragging = useRef<{ dx: number; dy: number } | null>(null);

  const onMouseDown = (e: React.MouseEvent) => {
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

function FloatingBar({
  seconds,
  paused,
  micOn,
  onMic,
  onPause,
  onStop,
  onCancel,
  onSettings,
  settingsOpen,
  onPip,
  onMinimize,
}: {
  seconds: number;
  paused: boolean;
  micOn: boolean;
  onMic: () => void;
  onPause: () => void;
  onStop: () => void;
  onCancel: () => void;
  onSettings: () => void;
  settingsOpen: boolean;
  onPip: () => void;
  onMinimize: () => void;
}) {
  const { pos, onMouseDown } = useDraggable({ x: 24, y: typeof window !== "undefined" ? window.innerHeight - 100 : 600 });
  return (
    <div
      className="fixed z-[60] select-none"
      style={{ left: pos.x, top: pos.y }}
    >
      <div
        className="flex items-center gap-2.5 rounded-full border border-white/20 bg-gradient-to-r from-accent/95 via-accent/95 to-accent/90 px-2.5 py-2 shadow-bar backdrop-blur text-foreground"
      >
        {/* drag handle + logo + timer */}
        <div
          onMouseDown={onMouseDown}
          className="flex cursor-grab items-center gap-3 rounded-full pl-1 pr-2 active:cursor-grabbing"
          title="Drag"
        >
          <img
            src={LOGO}
            alt="SAM"
            className="h-8 w-8 rounded-full ring-2 ring-white/40"
          />
          <div className="flex items-baseline gap-2 font-mono text-[15px] leading-none">
            <span className="inline-flex items-center gap-2 font-semibold">
              <span
                className={`inline-block h-2.5 w-2.5 rounded-full ring-2 ring-white/60 ${paused ? "bg-white" : "bg-destructive animate-pulse"}`}
              />
              <span className="text-[18px] font-semibold">{formatTime(seconds)}</span>
            </span>
            <span className="text-white/80 text-[13px] font-semibold">/ {formatTime(MAX_SECONDS)}</span>
          </div>
        </div>

        <BarBtn label={micOn ? "Mute mic" : "Unmute mic"} onClick={onMic} tone={micOn ? "primary" : "primary-muted"}>
          {micOn ? <Mic size={16} /> : <MicOff size={16} />}
        </BarBtn>
        <BarBtn label={paused ? "Resume" : "Pause"} onClick={onPause} tone={paused ? "success" : "primary"}>
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </BarBtn>
        <BarBtn label="Stop & save" onClick={onStop} tone="stop">
          <Square size={13} className="fill-current" />
        </BarBtn>
        <BarBtn label="Discard" onClick={onCancel} tone="primary">
          <Trash2 size={16} />
        </BarBtn>

        <div className="relative">
          <BarBtn label="Settings" onClick={onSettings} active={settingsOpen} tone="white-primary">
            <Settings size={16} />
          </BarBtn>
          {settingsOpen && (
            <div className="absolute bottom-full right-0 mb-2 w-56 rounded-xl border border-border bg-popover p-3 text-xs text-foreground shadow-panel">
              <div className="mb-2 font-semibold">Recording settings</div>
              <label className="mb-2 block text-muted-foreground">
                Microphone
                <select className="mt-1 w-full rounded-md border border-border bg-background px-2 py-1 text-foreground">
                  <option>MacBook Pro Microphone</option>
                  <option>AirPods Pro</option>
                </select>
              </label>
              <label className="flex items-center justify-between text-muted-foreground">
                Capture tab audio
                <input type="checkbox" defaultChecked className="accent-[oklch(0.58_0.22_275)]" />
              </label>
              <label className="mt-2 flex items-center justify-between text-muted-foreground">
                Auto-transcribe
                <input type="checkbox" defaultChecked className="accent-[oklch(0.58_0.22_275)]" />
              </label>
            </div>
          )}
        </div>
        <BarBtn label="Picture in picture" onClick={onPip} tone="white-primary">
          <PictureInPicture2 size={16} />
        </BarBtn>
        <BarBtn label="Minimize" onClick={onMinimize} tone="white-primary">
          <Minus size={16} />
        </BarBtn>
      </div>
    </div>
  );
}

function BarBtn({
  children,
  onClick,
  label,
  tone = "default",
  active,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  label: string;
  tone?: "default" | "danger" | "stop" | "muted" | "accent" | "success" | "primary" | "primary-muted" | "primary-text" | "white-primary" | "white";
  active?: boolean;
}) {
  const toneCls =
    tone === "danger"
      ? "text-white bg-red-500 hover:bg-red-600"
      : tone === "stop"
        ? "text-white bg-red-500 hover:bg-red-600"
        : tone === "muted"
          ? "text-white bg-[oklch(0.58_0.22_275/0.45)] hover:bg-[oklch(0.58_0.22_275/0.55)]"
          : tone === "success"
            ? "text-white bg-[oklch(0.68_0.15_155/0.92)] hover:bg-[oklch(0.68_0.15_155/0.82)]"
            : tone === "primary"
              ? "text-white bg-[oklch(0.58_0.22_275/0.92)] hover:bg-[oklch(0.58_0.22_275/0.82)]"
              : tone === "primary-muted"
                ? "text-white bg-[oklch(0.58_0.22_275/0.55)] hover:bg-[oklch(0.58_0.22_275/0.65)]"
                : tone === "white"
                  ? "text-foreground bg-white hover:bg-slate-100"
                  : tone === "white-primary"
                    ? "text-primary bg-white hover:bg-slate-100"
                    : tone === "primary-text"
                      ? "text-primary bg-transparent hover:bg-white/10"
                      : tone === "accent"
                        ? "text-white bg-[oklch(0.58_0.22_275/0.18)] hover:bg-[oklch(0.58_0.22_275/0.28)]"
                        : "text-white hover:bg-white/20";
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`grid h-9 w-9 place-items-center rounded-full transition ${toneCls} ${active ? "ring-2 ring-white/70" : ""}`}
    >
      {children}
    </button>
  );
}

/* ---------------- Minimized pill ---------------- */

function MinimizedPill({ seconds, paused, onExpand }: { seconds: number; paused: boolean; onExpand: () => void }) {
  const { pos, onMouseDown } = useDraggable({ x: 24, y: typeof window !== "undefined" ? window.innerHeight - 80 : 600 });
  return (
    <button
      onMouseDown={onMouseDown}
      onClick={onExpand}
      className="fixed z-[60] cursor-grab rounded-full border-0 bg-transparent p-0 shadow-none active:cursor-grabbing"
      style={{ left: pos.x, top: pos.y }}
      title="Click to expand"
    >
      <span className="relative flex items-center">
        <span className="relative z-10 mr-[-22px] mt-1 flex h-10 w-10 shrink-0 items-center justify-center">
          <svg viewBox="0 0 128 128" className="h-12 w-12 translate-x-[-4px] -translate-y-1 drop-shadow-[0_2px_8px_rgba(0,0,0,0.2)]" aria-hidden="true">
            <path
              d="M0 0 C0.09302055 11.26645507 0.16392697 22.53281753 0.20724869 33.79957962 C0.22804968 39.03221533 0.25622942 44.26458669 0.30175781 49.49707031 C0.345484 54.5545585 0.36919331 59.61179373 0.37950897 64.66945648 C0.38685256 66.59101081 0.40119184 68.5125526 0.42292023 70.43399811 C0.61056428 87.72823295 -2.10089466 101.51369318 -14.1875 114.75 C-24.73803401 124.59085684 -37.29373883 128.5855776 -51.4375 128.4375 C-52.95863403 128.42614014 -52.95863403 128.42614014 -54.51049805 128.41455078 C-61.67252796 128.25635681 -67.64692438 127.50401593 -74 124 C-74.85335937 123.57589844 -75.70671875 123.15179688 -76.5859375 122.71484375 C-87.9643014 116.58146141 -94.62948295 106.72264533 -98.8125 94.65625 C-102.19984967 81.6714096 -99.58761924 68.92685052 -93.3671875 57.27734375 C-86.40232025 45.67586487 -74.24883265 39.81966566 -62.6875 33.5625 C-61.42063731 32.87098843 -60.15412425 32.17883601 -58.88793945 31.48608398 C-56.25607454 30.04681668 -53.62273866 28.61029737 -50.98828125 27.17578125 C-45.16167382 24.00047955 -39.35236536 20.79383858 -33.54327393 17.5866394 C-31.70436902 16.57180944 -29.86471462 15.55834989 -28.02490234 14.54516602 C-22.9003274 11.72117836 -17.78185562 8.88819062 -12.6953125 5.99609375 C-11.55896362 5.35015259 -11.55896362 5.35015259 -10.3996582 4.69116211 C-9.059904 3.92655095 -7.7222988 3.15815487 -6.38745117 2.38500977 C-2.21650992 0 -2.21650992 0 0 0 Z"
              fill="#FD8C1F"
              transform="translate(115,0)"
            />
            <path
              d="M0 0 C4.06219391 0.04520725 6.5258907 0.61209239 9.75 3.25 C13.11688459 8.30032689 12.16077901 14.19293919 12.1875 20.125 C12.22037109 21.40503906 12.25324219 22.68507813 12.28710938 24.00390625 C12.33999578 33.20614132 12.33999578 33.20614132 10.64111328 36.21191406 C9.28515625 37.5703125 9.28515625 37.5703125 6.75 39.25 C6.42 39.58 6.09 39.91 5.75 40.25 C0.84400888 40.80419529 -3.03937787 40.99119722 -7.3125 38.375 C-11.85103629 33.39725052 -10.55489548 26.84569084 -10.625 20.4375 C-10.68107422 18.51067383 -10.68107422 18.51067383 -10.73828125 16.54492188 C-10.74988281 15.30677734 -10.76148438 14.06863281 -10.7734375 12.79296875 C-10.79325684 11.65883545 -10.81307617 10.52470215 -10.83349609 9.35620117 C-10.07501648 5.31848732 -8.32481125 3.86753619 -5.25 1.25 C-3.68966377 -0.31033623 -2.16052864 0.04292441 0 0 Z"
              fill="#615BFC"
              transform="translate(67.25,44.75)"
            />
            <path
              d="M0 0 C1.875 0.5 1.875 0.5 4 2 C4.51904962 3.97887669 5.0308186 5.96145655 5.4453125 7.96484375 C6.45055186 11.65308112 8.59498147 14.14738192 11.828125 16.109375 C15.78997486 17.73401847 19.80152307 17.53724586 24 17 C28.47990534 14.80077374 30.93862374 12.53502776 33 8 C33.78610316 5.3450478 34.40331267 2.70804248 35 0 C36.32 0.33 37.64 0.66 39 1 C38.72980587 7.07936783 38.03723846 11.17774296 34 16 C29.72971362 19.84325774 26.79903125 22 21 22 C21 23.98 21 25.96 21 28 C23.64 28 26.28 28 29 28 C29 29.32 29 30.64 29 32 C22.4 32 15.8 32 9 32 C9 30.68 9 29.36 9 28 C11.64 28 14.28 28 17 28 C17 26.02 17 24.04 17 22 C15.96875 21.9175 14.9375 21.835 13.875 21.75 C8.77082781 20.7620957 5.64433289 19.23715817 2.515625 14.98046875 C-0.41425582 10.1494574 -1.70407212 6.63257697 -1 1 C-0.67 0.67 -0.34 0.34 0 0 Z"
              fill="#675DF4"
              transform="translate(49,71)"
            />
          </svg>
          <span
            className={`absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-card ${paused ? "bg-muted-foreground" : "bg-destructive"}`}
          />
        </span>
        <span className="rounded-[10px] border border-border bg-card px-3 py-1 pl-7 shadow-bar">
          <span className="pr-2 font-mono text-[11px] font-semibold text-foreground">{formatTime(seconds)}</span>
        </span>
      </span>
    </button>
  );
}

/* ---------------- PiP window ---------------- */

function PipWindow({
  seconds,
  paused,
  micOn,
  onMic,
  onPause,
  onStop,
  onCancel,
  onExit,
}: {
  seconds: number;
  paused: boolean;
  micOn: boolean;
  onMic: () => void;
  onPause: () => void;
  onStop: () => void;
  onCancel: () => void;
  onExit: () => void;
}) {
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
            <div className="text-[10px] text-background/50">{paused ? "Paused" : "Recording"} • max {formatTime(MAX_SECONDS)}</div>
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

function PipBtn({ children, onClick, label }: { children: React.ReactNode; onClick?: () => void; label: string }) {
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

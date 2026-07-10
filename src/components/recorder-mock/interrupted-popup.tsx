import { AlertTriangle, CloudUpload, MonitorUp, Trash2, WifiOff } from "lucide-react";

type InterruptedPopupProps = {
  kind: "recording" | "network";
  source: string;
  startedAt: string;
  sizeLabel: string;
  anchor?: { top: number; right: number };
  onUpload: () => void;
  onResume: () => void;
  onDiscard: () => void;
};

export function InterruptedPopup({
  kind,
  source,
  startedAt,
  sizeLabel,
  anchor,
  onUpload,
  onResume,
  onDiscard,
}: InterruptedPopupProps) {
  const title = kind === "network" ? "Network Interrupted" : "Recording Interrupted";
  const description =
    kind === "network"
      ? "Upload was interrupted by a network issue. Check your connection and try uploading again once you're back online."
      : "This capture stopped unexpectedly. Resume to start a new recording, upload the recorded audio, or discard it.";

  const Icon = kind === "network" ? WifiOff : AlertTriangle;

  const primaryButtonClasses =
    "flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-[oklch(0.63_0.21_287)] px-4 py-2.5 text-[12px] font-semibold text-primary-foreground transition hover:brightness-110";
  const secondaryButtonClasses =
    "flex w-full items-center justify-center gap-2 rounded-xl border border-primary/20 bg-primary/5 px-4 py-2.5 text-[12px] font-semibold text-primary transition hover:bg-primary/10";

  const uploadButtonClasses = kind === "network" ? primaryButtonClasses : secondaryButtonClasses;
  const resumeButtonClasses = kind === "recording" ? primaryButtonClasses : secondaryButtonClasses;

  return (
    <div
      className="fixed z-50 w-[300px] overflow-hidden rounded-2xl border border-[oklch(0.7_0.18_24/0.24)] bg-card shadow-[0_22px_56px_rgba(170,45,45,0.18)]"
      style={{
        animation: "interruptPopupIn 220ms ease-out",
        top: anchor?.top ?? 8,
        right: anchor?.right ?? 24,
      }}
    >
      <div className="bg-[radial-gradient(circle_at_top,_rgba(255,133,133,0.16),_transparent_60%),linear-gradient(180deg,rgba(255,250,250,0.98),rgba(255,255,255,1))] p-4">
        <div className="flex flex-col items-center text-center">
          <div className="grid h-11 w-11 place-items-center text-destructive">
            <Icon size={26} />
          </div>
          <div className="mt-3 text-[15px] font-semibold text-foreground">{title}</div>
          <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{description}</p>
        </div>

        <div className="mt-4 rounded-2xl border border-[oklch(0.93_0.02_20)] bg-white/95 p-3.5 shadow-[0_10px_24px_rgba(0,0,0,0.05)]">
          <div className="grid gap-2.5 text-[11.5px]">
            <InfoRow label="Source" value={source} />
            <InfoRow label="Started" value={startedAt} />
            <InfoRow label="Size" value={sizeLabel} />
          </div>
        </div>

        <div className="mt-4 grid gap-2">
          <button
            onClick={onUpload}
            className={uploadButtonClasses}
          >
            <CloudUpload size={14} />
            Upload Recording
          </button>
          <button
            onClick={onResume}
            className={resumeButtonClasses}
          >
            <MonitorUp size={14} />
            Resume Recording
          </button>
          <button
            onClick={onDiscard}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-2.5 text-[12px] font-semibold text-destructive transition hover:bg-destructive/10"
          >
            <Trash2 size={14} />
            Discard
          </button>
        </div>
      </div>

      <style>{`@keyframes interruptPopupIn { from { opacity:0; transform: translateY(-8px) scale(.98); } to { opacity:1; transform: none; } }`}</style>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <span className="shrink-0 text-muted-foreground">{label}:</span>
      <span className="text-right font-medium text-foreground">{value}</span>
    </div>
  );
}

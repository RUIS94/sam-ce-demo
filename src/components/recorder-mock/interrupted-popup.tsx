import { AlertTriangle, CloudUpload, MonitorUp, Trash2 } from "lucide-react";

type InterruptedPopupProps = {
  source: string;
  startedAt: string;
  sizeLabel: string;
  anchor?: { top: number; right: number };
  onUpload: () => void;
  onResume: () => void;
  onDiscard: () => void;
};

export function InterruptedPopup({
  source,
  startedAt,
  sizeLabel,
  anchor,
  onUpload,
  onResume,
  onDiscard,
}: InterruptedPopupProps) {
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
        <div className="flex items-start gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-destructive/12 text-destructive">
            <AlertTriangle size={18} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[15px] font-semibold text-foreground">Recording Interrupted</div>
            <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
              SAM detected that this capture stopped unexpectedly. You can upload the recovered
              file, resume a new recording, or discard it.
            </p>
          </div>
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
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-[oklch(0.63_0.21_287)] px-4 py-2.5 text-[12px] font-semibold text-primary-foreground transition hover:brightness-110"
          >
            <CloudUpload size={14} />
            Upload Recording
          </button>
          <button
            onClick={onResume}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-primary/20 bg-primary/5 px-4 py-2.5 text-[12px] font-semibold text-primary transition hover:bg-primary/10"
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

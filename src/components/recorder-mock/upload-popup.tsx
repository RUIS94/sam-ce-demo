import { CheckCircle2, CloudUpload, LoaderCircle, X } from "lucide-react";

import { LOGO } from "./constants";

type UploadPopupProps = {
  progress: number;
  complete: boolean;
  onClose: () => void;
  side?: "right" | "left";
  anchor?: { top: number; right: number };
};

export function UploadPopup({
  progress,
  complete,
  onClose,
  side = "right",
  anchor,
}: UploadPopupProps) {
  return (
    <div
      className="fixed z-50 w-[300px] overflow-hidden rounded-2xl border border-[oklch(0.79_0.11_296/0.34)] bg-card shadow-[0_18px_48px_rgba(85,54,180,0.24)]"
      style={{
        animation: "uploadPopupIn 220ms ease-out",
        top: anchor?.top ?? 8,
        right: anchor?.right ?? (side === "left" ? 324 : 24),
      }}
    >
      <div className="bg-[radial-gradient(circle_at_top,_rgba(124,91,255,0.2),_transparent_62%),linear-gradient(180deg,rgba(244,239,255,0.96),rgba(255,255,255,0.98))] px-4 py-4">
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <img src={LOGO} alt="SAM" className="h-9 w-9 rounded-full ring-2 ring-white/80" />
            <span className="absolute -bottom-1 -right-1 grid h-5 w-5 place-items-center rounded-full bg-green-600 text-primary-foreground shadow-md">
              {complete ? <CheckCircle2 size={12} /> : <CloudUpload size={12} />}
            </span>
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[14px] font-semibold text-foreground">
              {complete ? "Upload complete" : "Uploading recording"}
            </div>
            <div className="text-[11px] text-muted-foreground">
              {complete
                ? "Your recording is now available in Sam Drive."
                : "Please keep this tab open while we save everything for you."}
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close upload popup"
            className="grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition hover:bg-white/70 hover:text-foreground"
          >
            <X size={15} />
          </button>
        </div>

        <div className="mt-4 rounded-2xl border border-white/80 bg-white/90 p-3.5 shadow-[0_10px_26px_rgba(77,54,153,0.08)] backdrop-blur">
          <div className="flex items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 text-[12px] font-semibold text-primary">
              {complete ? (
                <CheckCircle2 size={15} className="text-[oklch(0.68_0.15_155)]" />
              ) : (
                <LoaderCircle size={15} className="animate-spin" />
              )}
              {complete ? "Ready to review" : "Syncing audio and transcript"}
            </div>
            <span className="text-[18px] font-semibold text-foreground tabular-nums">
              {progress}%
            </span>
          </div>

          <div className="mt-3 h-3 overflow-hidden rounded-full bg-[oklch(0.95_0.02_285)]">
            <div
              className={`h-full rounded-full transition-[width] duration-200 ${
                complete
                  ? "bg-[linear-gradient(90deg,oklch(0.68_0.15_155),oklch(0.72_0.14_185))]"
                  : "bg-[linear-gradient(90deg,oklch(0.58_0.22_275),oklch(0.7_0.16_318),oklch(0.77_0.14_54))]"
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-3 flex flex-col gap-1 text-[11px]">
            <span className="text-muted-foreground">
              {complete ? "Everything uploaded successfully." : "Estimated time: about 5s"}
            </span>
            <span
              className={`font-semibold ${complete ? "text-[oklch(0.68_0.15_155)]" : "text-primary"}`}
            >
              {complete ? "Saved to workspace" : "Preparing files"}
            </span>
          </div>
        </div>
      </div>

      <style>{`@keyframes uploadPopupIn { from { opacity:0; transform: translateY(-8px) scale(.98); } to { opacity:1; transform: none; } }`}</style>
    </div>
  );
}

import { Apple, Smartphone } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

import type { QrPlatform } from "./types";

type QRModalProps = {
  platform: QrPlatform;
  onClose: () => void;
};

export function QRModal({ platform, onClose }: QRModalProps) {
  const url =
    platform === "android"
      ? "https://play.google.com/store/apps/details?id=com.sam.app"
      : "https://apps.apple.com/app/sam/id000000000";

  return (
    <div
      className="fixed inset-0 z-[70] grid place-items-center bg-foreground/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-[320px] rounded-2xl border border-border bg-card p-5 text-center shadow-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-1 flex items-center justify-center gap-2 text-sm font-semibold">
          {platform === "android" ? <Smartphone size={16} /> : <Apple size={16} />}
          Get SAM for {platform === "android" ? "Android" : "iOS"}
        </div>
        <p className="mb-4 text-xs text-muted-foreground">
          Scan with your phone camera to download.
        </p>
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

type ConfirmModalProps = {
  title: string;
  body: string;
  confirmLabel: string;
  cancelLabel?: string;
  onCancel: () => void;
  onConfirm: () => void;
};

export function ConfirmModal({
  title,
  body,
  confirmLabel,
  cancelLabel = "Keep recording",
  onCancel,
  onConfirm,
}: ConfirmModalProps) {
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
            {cancelLabel}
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

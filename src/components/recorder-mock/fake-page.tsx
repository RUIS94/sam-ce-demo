export function FakePage() {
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

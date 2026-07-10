import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import {
  BrowserChrome,
  ConfirmModal,
  ExtensionPopup,
  FakePage,
  FloatingBar,
  MinimizedPill,
  PipWindow,
  QRModal,
  SourcePicker,
} from "../components/recorder-mock";
import { MAX_SECONDS } from "../components/recorder-mock/constants";
import type { BarState, QrPlatform } from "../components/recorder-mock/types";
import { formatTime } from "../components/recorder-mock/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SAM — Chrome Extension Mock" },
      {
        name: "description",
        content: "Interactive mock of the SAM Chrome extension and floating recorder bar.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [popupOpen, setPopupOpen] = useState(true);
  const [moreOpen, setMoreOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState<QrPlatform | null>(null);
  const [pageToast, setPageToast] = useState<string | null>(null);

  const [recording, setRecording] = useState(false);
  const [paused, setPaused] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [micOn, setMicOn] = useState(true);
  const [barState, setBarState] = useState<BarState>("hidden");
  const [cancelConfirm, setCancelConfirm] = useState(false);
  const [barSettings, setBarSettings] = useState(false);
  const [sourcePicker, setSourcePicker] = useState(false);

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
      <BrowserChrome
        url={currentUrl}
        onExtClick={() => setPopupOpen((v) => !v)}
        recording={recording}
        paused={paused}
      />

      <div className="relative mx-auto max-w-[1400px] px-6 pb-24 pt-6">
        <FakePage />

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

        {sourcePicker && (
          <SourcePicker onCancel={() => setSourcePicker(false)} onPick={startRecording} />
        )}

        {qrOpen && <QRModal platform={qrOpen} onClose={() => setQrOpen(null)} />}

        {cancelConfirm && (
          <ConfirmModal
            title="Discard recording?"
            body="This will permanently delete the audio captured so far. This action cannot be undone."
            confirmLabel="Discard"
            onCancel={() => setCancelConfirm(false)}
            onConfirm={cancelRecording}
          />
        )}

        {pageToast && (
          <div className="fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 rounded-full bg-foreground/95 px-4 py-2 text-xs font-medium text-background shadow-bar">
            {pageToast}
          </div>
        )}
      </div>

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

import { createFileRoute } from "@tanstack/react-router";
import { useRecorderMock } from "../hooks/use-recorder-mock";

import {
  BrowserChrome,
  ConfirmModal,
  ExtensionPopup,
  FakePage,
  FloatingBar,
  InterruptedPopup,
  MeetingLinkModal,
  MinimizedPill,
  PipWindow,
  QRModal,
  ShareFlowOverlay,
  UploadPopup,
} from "../components/recorder-mock";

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
  const recorder = useRecorderMock();

  return (
    <div className="min-h-screen bg-[oklch(0.94_0.01_260)] text-foreground">
      <BrowserChrome
        url={recorder.currentUrl}
        onExtClick={recorder.toggleExtensionPopup}
        onInterrupt={recorder.simulateInterruption}
        onAnchorChange={recorder.setPopupAnchor}
        recording={recorder.recording}
        paused={recorder.paused}
        interrupted={Boolean(recorder.interruptedCapture)}
      />

      <div className="relative mx-auto max-w-[1400px] px-6 pb-24 pt-6">
        <FakePage />

        {recorder.popupOpen && !recorder.interruptedCapture && (
          <ExtensionPopup
            recording={recorder.recording}
            paused={recorder.paused}
            seconds={recorder.seconds}
            micOn={recorder.micOn}
            uploadStatus={recorder.uploadStatus}
            anchor={recorder.popupAnchor}
            barState={recorder.barState}
            onPause={() => recorder.setPaused((v) => !v)}
            onMic={() => recorder.setMicOn((v) => !v)}
            onStop={recorder.stopRecording}
            onCancel={recorder.openCancelConfirm}
            onPip={() => recorder.setBarState("pip")}
            onMinimize={() =>
              recorder.setBarState((v) => (v === "minimized" ? "docked" : "minimized"))
            }
            onClose={recorder.closeExtensionPopup}
            onOpenHistory={() => recorder.showToast("Opening Sam Drive → Transcript History…")}
            onUpgrade={() => recorder.showToast("Opening Billing → Upgrade plan…")}
            onMore={() => recorder.setMoreOpen((v) => !v)}
            moreOpen={recorder.moreOpen}
            onQR={(k) => recorder.setQrOpen(k)}
            onStart={recorder.openMeetingLink}
            onSignOut={() => {
              recorder.setMoreOpen(false);
              recorder.showToast("Signed out");
            }}
            onSettings={() => {
              recorder.setMoreOpen(false);
              recorder.showToast("Opening Settings…");
            }}
          />
        )}

        {recorder.interruptPopupOpen && recorder.interruptedCapture && (
          <InterruptedPopup
            kind={recorder.interruptedCapture.kind}
            source={recorder.interruptedCapture.source}
            startedAt={recorder.interruptedCapture.startedAt}
            sizeLabel={recorder.interruptedCapture.sizeLabel}
            anchor={recorder.popupAnchor}
            onUpload={recorder.uploadInterruptedRecording}
            onResume={recorder.resumeInterruptedRecording}
            onDiscard={recorder.openCancelConfirm}
          />
        )}

        {recorder.uploadOpen && (
          <UploadPopup
            progress={recorder.uploadProgress}
            complete={recorder.uploadComplete}
            onClose={recorder.closeUploadPopup}
            side={recorder.popupOpen ? "left" : "right"}
            anchor={recorder.popupAnchor}
          />
        )}

        {recorder.meetingLinkOpen && (
          <MeetingLinkModal
            meetings={recorder.meetings}
            search={recorder.meetingSearch}
            onSearchChange={recorder.setMeetingSearch}
            selectedIds={recorder.selectedMeetingIds}
            error={recorder.meetingLinkError}
            onToggle={recorder.toggleMeeting}
            onSkip={recorder.meetingSkip}
            onStart={recorder.meetingStart}
            onClose={recorder.closeMeetingLink}
          />
        )}

        {recorder.shareGuideOpen && (
          <ShareFlowOverlay
            pickerOpen={recorder.sharePickerOpen}
            shareTabAudio={recorder.shareTabAudio}
            onShareTabAudioChange={recorder.setShareTabAudio}
            error={recorder.shareError}
            selectedMeetingTitles={recorder.selectedMeetingTitles}
            onOpenPicker={recorder.reopenSharePicker}
            onClosePicker={recorder.closeSharePicker}
            onExit={recorder.exitShareFlow}
            onShare={recorder.handleShare}
          />
        )}

        {recorder.qrOpen && (
          <QRModal platform={recorder.qrOpen} onClose={() => recorder.setQrOpen(null)} />
        )}

        {recorder.cancelConfirm && (
          <ConfirmModal
            title={
              recorder.interruptedCapture ? "Discard recovered recording?" : "Discard recording?"
            }
            body={
              recorder.interruptedCapture
                ? "This will permanently delete the interrupted recording recovered from the browser session. This action cannot be undone."
                : "This will permanently delete the audio captured so far. This action cannot be undone."
            }
            confirmLabel="Discard"
            cancelLabel={recorder.interruptedCapture ? "Keep file" : "Keep recording"}
            onCancel={recorder.closeCancelConfirm}
            onConfirm={
              recorder.interruptedCapture
                ? recorder.discardInterruptedRecording
                : recorder.cancelRecording
            }
          />
        )}

        {recorder.pageToast && (
          <div className="fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 rounded-full bg-foreground/95 px-4 py-2 text-xs font-medium text-background shadow-bar">
            {recorder.pageToast}
          </div>
        )}
      </div>

      {recorder.barState === "docked" && (
        <FloatingBar
          seconds={recorder.seconds}
          paused={recorder.paused}
          micOn={recorder.micOn}
          onMic={() => recorder.setMicOn((v) => !v)}
          onPause={() => recorder.setPaused((v) => !v)}
          onStop={recorder.stopRecording}
          onCancel={recorder.openCancelConfirm}
          onSettings={() => recorder.setBarSettings((v) => !v)}
          settingsOpen={recorder.barSettings}
          onPip={() => recorder.setBarState("pip")}
          onMinimize={() => recorder.setBarState("minimized")}
        />
      )}
      {recorder.barState === "minimized" && (
        <MinimizedPill
          seconds={recorder.seconds}
          paused={recorder.paused}
          onExpand={() => recorder.setBarState("docked")}
        />
      )}
      {recorder.barState === "pip" && (
        <PipWindow
          seconds={recorder.seconds}
          paused={recorder.paused}
          micOn={recorder.micOn}
          onMic={() => recorder.setMicOn((v) => !v)}
          onPause={() => recorder.setPaused((v) => !v)}
          onStop={recorder.stopRecording}
          onCancel={recorder.openCancelConfirm}
          onExit={() => recorder.setBarState("docked")}
        />
      )}
    </div>
  );
}

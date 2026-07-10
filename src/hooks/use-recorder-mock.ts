import * as React from "react";

import { MAX_SECONDS } from "../components/recorder-mock/constants";
import type { BarState, QrPlatform } from "../components/recorder-mock/types";
import { formatTime } from "../components/recorder-mock/utils";

export type MeetingItem = {
  id: string;
  title: string;
};

type UploadStatus = "idle" | "uploading" | "uploaded";

type InterruptedCapture = {
  kind: "recording" | "network";
  source: string;
  startedAt: string;
  sizeLabel: string;
};

const MEETINGS: MeetingItem[] = [
  { id: "m_1001", title: "Acme — Q3 Renewal Discovery" },
  { id: "m_1002", title: "Globex — Demo Follow-up (Security + IT)" },
  { id: "m_1003", title: "Initech — Pricing & Procurement Review" },
  { id: "m_1004", title: "Umbrella — Stakeholder Alignment" },
];

export function useRecorderMock() {
  const [popupOpen, setPopupOpen] = React.useState(true);
  const [interruptPopupOpen, setInterruptPopupOpen] = React.useState(false);
  const [popupAnchor, setPopupAnchor] = React.useState<{ top: number; right: number }>({
    top: 64,
    right: 24,
  });
  const [moreOpen, setMoreOpen] = React.useState(false);
  const [qrOpen, setQrOpen] = React.useState<QrPlatform | null>(null);
  const [pageToast, setPageToast] = React.useState<string | null>(null);
  const [uploadPopupOpen, setUploadPopupOpen] = React.useState(false);
  const [uploadProgress, setUploadProgress] = React.useState(0);
  const [uploadStatus, setUploadStatus] = React.useState<UploadStatus>("idle");
  const [recordingStartedAt, setRecordingStartedAt] = React.useState<Date | null>(null);
  const [interruptedCapture, setInterruptedCapture] = React.useState<InterruptedCapture | null>(
    null,
  );

  const [recording, setRecording] = React.useState(false);
  const [paused, setPaused] = React.useState(false);
  const [seconds, setSeconds] = React.useState(0);
  const [micOn, setMicOn] = React.useState(true);
  const [barState, setBarState] = React.useState<BarState>("hidden");
  const [cancelConfirm, setCancelConfirm] = React.useState(false);
  const [barSettings, setBarSettings] = React.useState(false);

  const [meetingLinkOpen, setMeetingLinkOpen] = React.useState(false);
  const [meetingSearch, setMeetingSearch] = React.useState("");
  const [selectedMeetingIds, setSelectedMeetingIds] = React.useState<string[]>([]);
  const [meetingLinkError, setMeetingLinkError] = React.useState<string | null>(null);

  const [shareGuideOpen, setShareGuideOpen] = React.useState(false);
  const [sharePickerOpen, setSharePickerOpen] = React.useState(false);
  const [shareTabAudio, setShareTabAudio] = React.useState(false);
  const [shareError, setShareError] = React.useState<string | null>(null);

  const currentUrl = "https://mail.google.com/mail/u/0/#inbox";

  React.useEffect(() => {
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
  }, [paused, recording]);

  React.useEffect(() => {
    if (uploadStatus !== "uploading") return;

    setUploadProgress(0);

    const startedAt = window.performance.now();
    const totalMs = 5000;
    const tick = window.setInterval(() => {
      const elapsed = window.performance.now() - startedAt;
      const nextProgress = Math.min(100, Math.round((elapsed / totalMs) * 100));

      setUploadProgress(nextProgress);
      if (nextProgress >= 100) {
        window.clearInterval(tick);
        setUploadStatus("uploaded");
      }
    }, 100);

    return () => window.clearInterval(tick);
  }, [uploadStatus]);

  const showToast = React.useCallback((msg: string) => {
    setPageToast(msg);
    window.setTimeout(() => setPageToast(null), 2200);
  }, []);

  const resetUploadState = React.useCallback(() => {
    setUploadPopupOpen(false);
    setUploadProgress(0);
    setUploadStatus("idle");
  }, []);

  const startUpload = React.useCallback(() => {
    setRecording(false);
    setPaused(false);
    setBarState("hidden");
    setBarSettings(false);
    setMoreOpen(false);
    setUploadProgress(0);
    setUploadStatus("uploading");
    setUploadPopupOpen(true);
  }, []);

  const openMeetingLink = React.useCallback(() => {
    setMeetingSearch("");
    setSelectedMeetingIds([]);
    setMeetingLinkError(null);
    setMeetingLinkOpen(true);
  }, []);

  const closeMeetingLink = React.useCallback(() => {
    setMeetingLinkError(null);
    setMeetingLinkOpen(false);
  }, []);

  const toggleMeeting = React.useCallback((id: string) => {
    setMeetingLinkError(null);
    setSelectedMeetingIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      return [...prev, id];
    });
  }, []);

  const beginShareFlow = React.useCallback(() => {
    setMeetingLinkOpen(false);
    setShareError(null);
    setShareTabAudio(false);
    setPopupOpen(false);
    setInterruptedCapture(null);
    resetUploadState();
    setShareGuideOpen(true);
    setSharePickerOpen(true);
  }, [resetUploadState]);

  const meetingSkip = React.useCallback(() => {
    setSelectedMeetingIds([]);
    setMeetingLinkError(null);
    beginShareFlow();
  }, [beginShareFlow]);

  const meetingStart = React.useCallback(() => {
    if (selectedMeetingIds.length === 0) {
      setMeetingLinkError(
        "Please select a related meeting, or click Skip to continue without linking this recording.",
      );
      return;
    }
    setMeetingLinkError(null);
    beginShareFlow();
  }, [beginShareFlow, selectedMeetingIds.length]);

  const exitShareFlow = React.useCallback(() => {
    setShareGuideOpen(false);
    setSharePickerOpen(false);
    setShareError(null);
    setPopupOpen(true);
  }, []);

  const reopenSharePicker = React.useCallback(() => {
    setShareError(null);
    setSharePickerOpen(true);
  }, []);

  const closeSharePicker = React.useCallback(() => {
    setSharePickerOpen(false);
    setShareError(null);
  }, []);

  const handleShare = React.useCallback(
    ({ label, shareTabAudio: audio }: { label: string; shareTabAudio: boolean }) => {
      if (!audio) {
        setSharePickerOpen(false);
        setShareError("The system audio is not enabled. Please enable it and try again.");
        return;
      }

      setShareGuideOpen(false);
      setSharePickerOpen(false);
      setShareError(null);

      setRecording(true);
      setPaused(false);
      setSeconds(0);
      setRecordingStartedAt(new Date());
      setBarState("docked");
      setPopupOpen(false);
      setInterruptedCapture(null);
      resetUploadState();

      showToast(`Recording started — ${label}`);
    },
    [resetUploadState, showToast],
  );

  const stopRecording = React.useCallback(() => {
    setPopupOpen(false);
    startUpload();
    showToast(`Recording saved (${formatTime(seconds)}) to Sam Drive`);
  }, [seconds, showToast, startUpload]);

  const closeUploadPopup = React.useCallback(() => {
    setUploadPopupOpen(false);
    setPopupOpen(true);
  }, []);

  const toggleExtensionPopup = React.useCallback(() => {
    if (interruptedCapture) {
      setInterruptPopupOpen((v) => !v);
      setPopupOpen(false);
      return;
    }
    setPopupOpen((prev) => {
      const next = !prev;
      if (!next && uploadStatus === "uploaded") resetUploadState();
      return next;
    });
  }, [interruptedCapture, resetUploadState, uploadStatus]);

  const closeExtensionPopup = React.useCallback(() => {
    setPopupOpen(false);
    if (uploadStatus === "uploaded") resetUploadState();
  }, [resetUploadState, uploadStatus]);

  const simulateInterruption = React.useCallback((kind: "recording" | "network" = "recording") => {
    setInterruptedCapture({
      kind,
      source: "Screen recording",
      startedAt: "10/07/2026, 15:28:53",
      sizeLabel: "~12.1 MB",
    });

    setRecording(false);
    setPaused(false);
    setBarState("hidden");
    setBarSettings(false);
    setMoreOpen(false);
    setMeetingLinkOpen(false);
    setShareGuideOpen(false);
    setSharePickerOpen(false);
    setUploadPopupOpen(false);
    setUploadStatus("idle");
    setPopupOpen(false);
    setInterruptPopupOpen(false);

    showToast(kind === "network" ? "Network interrupted. Upload requires reconnection." : "Recording interrupted unexpectedly.");
  }, [showToast]);

  const uploadInterruptedRecording = React.useCallback(() => {
    setInterruptedCapture(null);
    setInterruptPopupOpen(false);
    setPopupOpen(true);
    startUpload();
    showToast("Uploading recovered recording...");
  }, [showToast, startUpload]);

  const resumeInterruptedRecording = React.useCallback(() => {
    setInterruptedCapture(null);
    setInterruptPopupOpen(false);
    beginShareFlow();
    showToast("Resuming source selection...");
  }, [beginShareFlow, showToast]);

  const cancelRecording = React.useCallback(() => {
    setCancelConfirm(false);
    setRecording(false);
    setPaused(false);
    setSeconds(0);
    setRecordingStartedAt(null);
    setBarState("hidden");
    setInterruptedCapture(null);
    resetUploadState();
    showToast("Recording discarded");
  }, [resetUploadState, showToast]);

  const discardInterruptedRecording = React.useCallback(() => {
    setCancelConfirm(false);
    setInterruptedCapture(null);
    setRecordingStartedAt(null);
    setSeconds(0);
    resetUploadState();
    setPopupOpen(true);
    showToast("Recovered recording discarded");
  }, [resetUploadState, showToast]);

  const openCancelConfirm = React.useCallback(() => {
    setInterruptPopupOpen(false);
    setCancelConfirm(true);
  }, []);
  const closeCancelConfirm = React.useCallback(() => setCancelConfirm(false), []);

  const selectedMeetingTitles = React.useMemo(() => {
    const set = new Set(selectedMeetingIds);
    return MEETINGS.filter((m) => set.has(m.id)).map((m) => m.title);
  }, [selectedMeetingIds]);

  return {
    currentUrl,
    popupOpen,
    setPopupOpen,
    popupAnchor,
    setPopupAnchor,
    moreOpen,
    setMoreOpen,
    qrOpen,
    setQrOpen,
    pageToast,
    showToast,
    uploadOpen: uploadPopupOpen,
    uploadProgress,
    uploadComplete: uploadStatus === "uploaded",
    uploadStatus,
    closeUploadPopup,
    toggleExtensionPopup,
    closeExtensionPopup,
    simulateInterruption,
    interruptedCapture,
    interruptPopupOpen,
    uploadInterruptedRecording,
    resumeInterruptedRecording,
    discardInterruptedRecording,

    recording,
    paused,
    seconds,
    micOn,
    barState,
    cancelConfirm,
    barSettings,
    setPaused,
    setMicOn,
    setBarState,
    setBarSettings,
    openCancelConfirm,
    closeCancelConfirm,
    stopRecording,
    cancelRecording,

    meetings: MEETINGS,
    meetingLinkOpen,
    meetingSearch,
    setMeetingSearch,
    selectedMeetingIds,
    selectedMeetingTitles,
    meetingLinkError,
    toggleMeeting,
    openMeetingLink,
    closeMeetingLink,
    meetingSkip,
    meetingStart,

    shareGuideOpen,
    sharePickerOpen,
    shareTabAudio,
    setShareTabAudio,
    shareError,
    handleShare,
    reopenSharePicker,
    closeSharePicker,
    exitShareFlow,
  };
}

import { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Video,
  VideoOff,
  Monitor,
  MonitorOff,
  RecordCircle,
  Square,
  Loader2,
  AlertCircle,
  CheckCircle,
  Download,
  Play,
  Mic,
  MicOff,
  Settings,
  X,
  Maximize,
  Minimize,
  Camera,
  CameraOff,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { saveVideoRecording } from "@/lib/ai";

export interface VideoInterviewProps {
  role: string;
  company?: string;
  sessionId?: string;
  onEnd: () => void;
  onRecordingComplete?: (videoUrl: string, type: "camera" | "screen" | "both") => void;
}

export interface RecordingState {
  isRecording: boolean;
  isPaused: boolean;
  duration: number;
  blob?: Blob;
  previewUrl?: string;
  error?: string;
}

type RecordingMode = "camera" | "screen" | "both";

const VideoInterview = ({
  role,
  company,
  sessionId,
  onEnd,
  onRecordingComplete,
}: VideoInterviewProps) => {
  const { toast } = useToast();

  // Recording modes
  const [recordingMode, setRecordingMode] = useState<RecordingMode>("both");
  const [cameraEnabled, setCameraEnabled] = useState(true);
  const [screenEnabled, setScreenEnabled] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(true);

  // Media streams
  const cameraStreamRef = useRef<MediaStream | null>(null);
  const screenStreamRef = useRef<MediaStream | null>(null);
  const combinedStreamRef = useRef<MediaStream | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);

  // UI state
  const [cameraState, setCameraState] = useState<RecordingState>({
    isRecording: false,
    isPaused: false,
    duration: 0,
  });
  const [screenState, setScreenState] = useState<RecordingState>({
    isRecording: false,
    isPaused: false,
    duration: 0,
  });
  const [combinedState, setCombinedState] = useState<RecordingState>({
    isRecording: false,
    isPaused: false,
    duration: 0,
  });
  const [isInitializing, setIsInitializing] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [previewVideoUrl, setPreviewVideoUrl] = useState<string | null>(null);
  const [previewType, setPreviewType] = useState<RecordingMode>("camera");

  // Timer refs
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);
  const pausedDurationRef = useRef<number>(0);

  // Video elements for preview
  const cameraVideoRef = useRef<HTMLVideoElement>(null);
  const screenVideoRef = useRef<HTMLVideoElement>(null);
  const combinedVideoRef = useRef<HTMLVideoElement>(null);
  const previewVideoRef = useRef<HTMLVideoElement>(null);

  // ─── Helpers ────────────────────────────────────────────────

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const updateTimer = useCallback((stateSetter: React.Dispatch<React.SetStateAction<RecordingState>>) => {
    if (startTimeRef.current === 0) return;
    const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000) - pausedDurationRef.current;
    stateSetter((prev) => ({ ...prev, duration: elapsed }));
  }, []);

  const startTimer = useCallback((stateSetter: React.Dispatch<React.SetStateAction<RecordingState>>) => {
    startTimeRef.current = Date.now();
    pausedDurationRef.current = 0;
    timerIntervalRef.current = setInterval(() => updateTimer(stateSetter), 1000);
  }, [updateTimer]);

  const pauseTimer = useCallback(() => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
      pausedDurationRef.current += Math.floor((Date.now() - startTimeRef.current) / 1000);
    }
  }, []);

  const resetTimer = useCallback((stateSetter: React.Dispatch<React.SetStateAction<RecordingState>>) => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
    startTimeRef.current = 0;
    pausedDurationRef.current = 0;
    stateSetter((prev) => ({ ...prev, duration: 0 }));
  }, []);

  // ─── Camera Access ──────────────────────────────────────────

  const initCamera = useCallback(async (): Promise<MediaStream | null> => {
    if (cameraStreamRef.current) return cameraStreamRef.current;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: "user",
        },
        audio: audioEnabled,
      });
      cameraStreamRef.current = stream;
      if (cameraVideoRef.current) {
        cameraVideoRef.current.srcObject = stream;
      }
      return stream;
    } catch (err) {
      console.error("Camera access denied:", err);
      toast({
        title: "Camera access denied",
        description: "Please allow camera permissions to record video interviews.",
        variant: "destructive",
      });
      return null;
    }
  }, [audioEnabled, toast]);

  const stopCamera = useCallback(() => {
    if (cameraStreamRef.current) {
      cameraStreamRef.current.getTracks().forEach((track) => track.stop());
      cameraStreamRef.current = null;
    }
    if (cameraVideoRef.current) {
      cameraVideoRef.current.srcObject = null;
    }
  }, []);

  const toggleCamera = useCallback(async () => {
    if (cameraStreamRef.current) {
      stopCamera();
      setCameraEnabled(false);
    } else {
      await initCamera();
      setCameraEnabled(true);
    }
  }, [initCamera, stopCamera]);

  // ─── Screen Capture ─────────────────────────────────────────

  const initScreen = useCallback(async (): Promise<MediaStream | null> => {
    if (screenStreamRef.current) return screenStreamRef.current;

    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: {
          cursor: "always",
        },
        audio: {
          suppressLocalAudioPlayback: false,
        },
      });
      screenStreamRef.current = stream;

      // Handle user stopping screen share via browser UI
      stream.getVideoTracks()[0]?.addEventListener("ended", () => {
        stopScreen();
        setScreenEnabled(false);
        setScreenState((prev) => ({ ...prev, isRecording: false }));
      });

      if (screenVideoRef.current) {
        screenVideoRef.current.srcObject = stream;
      }
      return stream;
    } catch (err) {
      console.error("Screen capture denied:", err);
      toast({
        title: "Screen sharing denied",
        description: "Please allow screen sharing to record your screen.",
        variant: "destructive",
      });
      return null;
    }
  }, [toast]);

  const stopScreen = useCallback(() => {
    if (screenStreamRef.current) {
      screenStreamRef.current.getTracks().forEach((track) => track.stop());
      screenStreamRef.current = null;
    }
    if (screenVideoRef.current) {
      screenVideoRef.current.srcObject = null;
    }
  }, []);

  const toggleScreen = useCallback(async () => {
    if (screenStreamRef.current) {
      stopScreen();
      setScreenEnabled(false);
    } else {
      await initScreen();
      setScreenEnabled(true);
    }
  }, [initScreen, stopScreen]);

  // ─── Combined Stream (Picture-in-Picture) ───────────────────

  const createCombinedStream = useCallback(async (): Promise<MediaStream | null> => {
    const cameraStream = cameraStreamRef.current || (await initCamera());
    const screenStream = screenStreamRef.current || (await initScreen());

    if (!cameraStream || !screenStream) return null;

    // Create a canvas to composite camera over screen
    const canvas = document.createElement("canvas");
    canvas.width = 1920;
    canvas.height = 1080;
    const ctx = canvas.getContext("2d")!;

    const screenVideo = document.createElement("video");
    screenVideo.srcObject = screenStream;
    screenVideo.muted = true;
    screenVideo.play();

    const cameraVideo = document.createElement("video");
    cameraVideo.srcObject = cameraStream;
    cameraVideo.muted = true;
    cameraVideo.play();

    await Promise.all([screenVideo.play(), cameraVideo.play()]);

    const drawFrame = () => {
      // Draw screen
      ctx.drawImage(screenVideo, 0, 0, canvas.width, canvas.height);

      // Draw camera in bottom-right corner (PiP)
      const camWidth = 320;
      const camHeight = 180;
      const margin = 20;
      ctx.drawImage(
        cameraVideo,
        canvas.width - camWidth - margin,
        canvas.height - camHeight - margin,
        camWidth,
        camHeight
      );

      // Draw border around camera
      ctx.strokeStyle = "#3b82f6";
      ctx.lineWidth = 3;
      ctx.strokeRect(
        canvas.width - camWidth - margin,
        canvas.height - camHeight - margin,
        camWidth,
        camHeight
      );

      requestAnimationFrame(drawFrame);
    };
    drawFrame();

    const combinedStream = canvas.captureStream(30);

    // Add audio from camera (or screen if preferred)
    const audioTrack = cameraStream.getAudioTracks()[0] || screenStream.getAudioTracks()[0];
    if (audioTrack) {
      combinedStream.addTrack(audioTrack);
    }

    combinedStreamRef.current = combinedStream;
    if (combinedVideoRef.current) {
      combinedVideoRef.current.srcObject = combinedStream;
    }

    return combinedStream;
  }, [initCamera, initScreen]);

  const stopCombined = useCallback(() => {
    if (combinedStreamRef.current) {
      combinedStreamRef.current.getTracks().forEach((track) => track.stop());
      combinedStreamRef.current = null;
    }
    if (combinedVideoRef.current) {
      combinedVideoRef.current.srcObject = null;
    }
  }, []);

  // ─── Recording Logic ────────────────────────────────────────

  const startRecording = useCallback(
    async (mode: RecordingMode) => {
      let stream: MediaStream | null = null;
      let stateSetter: React.Dispatch<React.SetStateAction<RecordingState>>;

      switch (mode) {
        case "camera":
          stream = cameraStreamRef.current || (await initCamera());
          stateSetter = setCameraState;
          break;
        case "screen":
          stream = screenStreamRef.current || (await initScreen());
          stateSetter = setScreenState;
          break;
        case "both":
          stream = combinedStreamRef.current || (await createCombinedStream());
          stateSetter = setCombinedState;
          break;
      }

      if (!stream) {
        toast({
          title: "Cannot start recording",
          description: "No media stream available. Check permissions.",
          variant: "destructive",
        });
        return;
      }

      recordedChunksRef.current = [];

      const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
        ? "video/webm;codecs=vp9"
        : MediaRecorder.isTypeSupported("video/webm;codecs=vp8")
        ? "video/webm;codecs=vp8"
        : "video/webm";

      try {
        const recorder = new MediaRecorder(stream, { mimeType });
        mediaRecorderRef.current = recorder;

        recorder.ondataavailable = (e) => {
          if (e.data.size > 0) recordedChunksRef.current.push(e.data);
        };

        recorder.onstop = () => {
          const blob = new Blob(recordedChunksRef.current, { type: mimeType });
          const url = URL.createObjectURL(blob);
          stateSetter((prev) => ({
            ...prev,
            isRecording: false,
            blob,
            previewUrl: url,
          }));
          setPreviewVideoUrl(url);
          setPreviewType(mode);
          setShowPreview(true);

          // Upload to Supabase Storage
          if (sessionId && blob.size > 0) {
            uploadRecording(blob, mode);
          }
        };

        recorder.onerror = (e) => {
          console.error("Recording error:", e);
          stateSetter((prev) => ({ ...prev, error: "Recording failed" }));
        };

        recorder.start(100); // Collect data every 100ms
        stateSetter((prev) => ({ ...prev, isRecording: true, isPaused: false, error: undefined }));
        startTimer(stateSetter);
      } catch (err) {
        console.error("Failed to start recording:", err);
        toast({
          title: "Recording failed",
          description: "Could not start the recorder. Try a different mode.",
          variant: "destructive",
        });
      }
    },
    [initCamera, initScreen, createCombinedStream, startTimer, sessionId, toast]
  );

  const pauseRecording = useCallback((mode: RecordingMode) => {
    if (!mediaRecorderRef.current || mediaRecorderRef.current.state !== "recording") return;

    mediaRecorderRef.current.pause();
    pauseTimer();

    const stateSetter = mode === "camera" ? setCameraState : mode === "screen" ? setScreenState : setCombinedState;
    stateSetter((prev) => ({ ...prev, isPaused: true }));
  }, [pauseTimer]);

  const resumeRecording = useCallback((mode: RecordingMode) => {
    if (!mediaRecorderRef.current || mediaRecorderRef.current.state !== "paused") return;

    mediaRecorderRef.current.resume();
    startTimer(mode === "camera" ? setCameraState : mode === "screen" ? setScreenState : setCombinedState);

    const stateSetter = mode === "camera" ? setCameraState : mode === "screen" ? setScreenState : setCombinedState;
    stateSetter((prev) => ({ ...prev, isPaused: false }));
  }, [startTimer]);

  const stopRecording = useCallback((mode: RecordingMode) => {
    if (!mediaRecorderRef.current || mediaRecorderRef.current.state === "inactive") return;

    mediaRecorderRef.current.stop();
    resetTimer(mode === "camera" ? setCameraState : mode === "screen" ? setScreenState : setCombinedState);
  }, [resetTimer]);

  // ─── Supabase Storage Upload ────────────────────────────────

  const uploadRecording = useCallback(
    async (blob: Blob, type: RecordingMode) => {
      if (!sessionId) return;

      try {
        const fileName = `${sessionId}/${type}_${Date.now()}.webm`;
        const { error: uploadError } = await supabase.storage
          .from("interview-recordings")
          .upload(fileName, blob, {
            contentType: "video/webm",
            upsert: false,
          });

        if (uploadError) {
          console.error("Upload error:", uploadError);
          toast({
            title: "Upload failed",
            description: "Recording saved locally but could not be uploaded.",
            variant: "destructive",
          });
        } else {
          const { data } = supabase.storage.from("interview-recordings").getPublicUrl(fileName);

          // Save metadata to database
          await saveVideoRecording({
            sessionId,
            recordingType: type,
            filePath: fileName,
            publicUrl: data.publicUrl,
            durationSeconds: Math.round(
              type === "camera" ? cameraState.duration :
              type === "screen" ? screenState.duration : combinedState.duration
            ),
            fileSizeBytes: blob.size,
            mimeType: "video/webm",
            metadata: {
              role,
              company,
              recordedAt: new Date().toISOString(),
            },
          });

          toast({
            title: "Recording saved",
            description: `${type.charAt(0).toUpperCase() + type.slice(1)} recording uploaded successfully.`,
          });
          onRecordingComplete?.(data.publicUrl, type);
        }
      } catch (err) {
        console.error("Upload exception:", err);
      }
    },
    [sessionId, toast, onRecordingComplete, role, company, cameraState.duration, screenState.duration, combinedState.duration]
  );

  // ─── Cleanup on Unmount ────────────────────────────────────

  useEffect(() => {
    return () => {
      stopCamera();
      stopScreen();
      stopCombined();
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      if (previewVideoUrl) URL.revokeObjectURL(previewVideoUrl);
      // Revoke all preview URLs
      [cameraState, screenState, combinedState].forEach((s) => {
        if (s.previewUrl) URL.revokeObjectURL(s.previewUrl);
      });
    };
  }, [stopCamera, stopScreen, stopCombined, previewVideoUrl, cameraState, screenState, combinedState]);

  // ─── Mode Change Handling ──────────────────────────────────

  useEffect(() => {
    setCameraEnabled(recordingMode === "camera" || recordingMode === "both");
    setScreenEnabled(recordingMode === "screen" || recordingMode === "both");
    setAudioEnabled(true);
  }, [recordingMode]);

  // ─── Current State Getter ──────────────────────────────────

  const getCurrentState = (mode: RecordingMode) => {
    switch (mode) {
      case "camera":
        return cameraState;
      case "screen":
        return screenState;
      case "both":
        return combinedState;
    }
  };

  const currentState = getCurrentState(recordingMode);
  const isAnyRecording = cameraState.isRecording || screenState.isRecording || combinedState.isRecording;

  // ─── Render ─────────────────────────────────────────────────

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-lg font-semibold text-foreground">Video Interview</h1>
          <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-primary/10 text-primary border border-primary/20">
            {role}
          </span>
          {company && (
            <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-secondary text-secondary-foreground border border-border">
              {company}
            </span>
          )}
          <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-green-500/10 text-green-600 border border-green-200">
            🎥 Live Video
          </span>
        </div>
        <Button variant="destructive" size="sm" onClick={onEnd} disabled={isAnyRecording}>
          End Interview
        </Button>
      </div>

      {/* Recording Mode Selector */}
      <Card className="mb-4">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-4">
            <Label className="text-sm font-medium">Recording Mode</Label>
            <div className="flex items-center gap-2">
              <Settings className="h-4 w-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Configure what to record</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {(["camera", "screen", "both"] as RecordingMode[]).map((mode) => (
              <Button
                key={mode}
                variant={recordingMode === mode ? "default" : "outline"}
                size="sm"
                onClick={() => setRecordingMode(mode)}
                className="gap-2"
              >
                {mode === "camera" && <Video className="h-4 w-4" />}
                {mode === "screen" && <Monitor className="h-4 w-4" />}
                {mode === "both" && (
                  <>
                    <Video className="h-4 w-4" />
                    <Monitor className="h-4 w-4 ml-1 -mt-1" style={{ opacity: 0.6 }} />
                  </>
                )}
                {mode === "camera" && "Camera Only"}
                {mode === "screen" && "Screen Only"}
                {mode === "both" && "Camera + Screen"}
              </Button>
            ))}
          </div>

          {/* Audio/Video Toggles */}
          <Separator className="my-4" />
          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={cameraEnabled}
                onChange={() => toggleCamera()}
                className="sr-only peer"
              />
              <div className="relative flex h-6 w-11 items-center rounded-full bg-secondary peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-ring peer-focus:ring-offset-2 peer-checked:bg-primary after:absolute after:top-[2px] after:start-[2px] after:h-5 after:w-5 after:rounded-full after:bg-background after:transition-all peer-checked:after:translate-x-full after:peer-checked:bg-primary-foreground" />
              <span className="text-sm">Camera</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={screenEnabled}
                onChange={() => toggleScreen()}
                className="sr-only peer"
              />
              <div className="relative flex h-6 w-11 items-center rounded-full bg-secondary peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-ring peer-focus:ring-offset-2 peer-checked:bg-primary after:absolute after:top-[2px] after:start-[2px] after:h-5 after:w-5 after:rounded-full after:bg-background after:transition-all peer-checked:after:translate-x-full after:peer-checked:bg-primary-foreground" />
              <span className="text-sm">Screen</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={audioEnabled}
                onChange={(e) => setAudioEnabled(e.target.checked)}
                className="sr-only peer"
              />
              <div className="relative flex h-6 w-11 items-center rounded-full bg-secondary peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-ring peer-focus:ring-offset-2 peer-checked:bg-primary after:absolute after:top-[2px] after:start-[2px] after:h-5 after:w-5 after:rounded-full after:bg-background after:transition-all peer-checked:after:translate-x-full after:peer-checked:bg-primary-foreground" />
              <span className="text-sm">Audio</span>
            </label>
          </div>
        </CardContent>
      </Card>

      {/* Live Preview Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="relative flex-1 overflow-hidden rounded-xl border border-border bg-black/10">
          {/* Main Preview */}
          {recordingMode === "camera" && (
            <video
              ref={cameraVideoRef}
              autoPlay
              muted
              playsInline
              className="w-full h-full object-cover"
            />
          )}
          {recordingMode === "screen" && (
            <video
              ref={screenVideoRef}
              autoPlay
              muted
              playsInline
              className="w-full h-full object-contain"
            />
          )}
          {recordingMode === "both" && (
            <video
              ref={combinedVideoRef}
              autoPlay
              muted
              playsInline
              className="w-full h-full object-cover"
            />
          )}

          {/* Recording Indicator Overlay */}
          {currentState.isRecording && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute top-4 left-4 flex items-center gap-2 rounded-lg bg-red-500/90 px-3 py-1.5 text-white text-sm font-mono"
            >
              <motion.span
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="h-2 w-2 rounded-full bg-white"
              />
              {currentState.isPaused ? "PAUSED" : "REC"}
              <span className="font-mono">{formatDuration(currentState.duration)}</span>
            </motion.div>
          )}

          {/* PiP Camera Preview for Screen mode */}
          {recordingMode === "screen" && cameraEnabled && cameraStreamRef.current && (
            <video
              ref={cameraVideoRef}
              autoPlay
              muted
              playsInline
              className="absolute bottom-4 right-4 w-64 h-36 rounded-lg border-2 border-primary/50 object-cover"
              style={{ zIndex: 10 }}
            />
          )}

          {/* Empty State */}
          {!cameraStreamRef.current && !screenStreamRef.current && !combinedStreamRef.current && (
            <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-8">
              <Video className="h-16 w-16 mb-4 opacity-50" />
              <h3 className="text-lg font-medium text-foreground mb-2">No Video Source Active</h3>
              <p className="text-sm mb-4">Select a recording mode and enable camera/screen to start preview</p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => initCamera()}>
                  <Camera className="h-4 w-4 mr-1" /> Enable Camera
                </Button>
                <Button variant="outline" size="sm" onClick={() => initScreen()}>
                  <Monitor className="h-4 w-4 mr-1" /> Share Screen
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="mt-4 flex items-center justify-center gap-4 p-4 border-t border-border">
          {/* Camera Controls */}
          {recordingMode === "camera" || recordingMode === "both" ? (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-card border border-border">
              <Label className="text-xs text-muted-foreground mr-2">Camera</Label>
              {currentState.isRecording ? (
                <>
                  {currentState.isPaused ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => resumeRecording("camera")}
                      className="gap-1"
                    >
                      <Play className="h-4 w-4" /> Resume
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => pauseRecording("camera")}
                      className="gap-1"
                    >
                      <Square className="h-4 w-4" /> Pause
                    </Button>
                  )}
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => stopRecording("camera")}
                    className="gap-1"
                  >
                    <Square className="h-4 w-4" /> Stop
                  </Button>
                </>
              ) : (
                <Button
                  variant={cameraState.blob ? "outline" : "default"}
                  size="sm"
                  onClick={() => startRecording("camera")}
                  disabled={isInitializing || isAnyRecording}
                  className="gap-1 gradient-primary text-primary-foreground border-0 hover:opacity-90"
                >
                  <RecordCircle className="h-4 w-4" /> Record
                </Button>
              )}
              {cameraState.blob && !currentState.isRecording && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setPreviewVideoUrl(cameraState.previewUrl!);
                    setPreviewType("camera");
                    setShowPreview(true);
                  }}
                  className="gap-1"
                >
                  <Play className="h-4 w-4" /> Preview
                </Button>
              )}
              {currentState.error && (
                <AlertCircle className="h-4 w-4 text-destructive" title={currentState.error} />
              )}
              {currentState.duration > 0 && (
                <span className="text-xs font-mono text-muted-foreground ml-2">
                  {formatDuration(currentState.duration)}
                </span>
              )}
            </div>
          ) : null}

          {/* Screen Controls */}
          {recordingMode === "screen" || recordingMode === "both" ? (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-card border border-border">
              <Label className="text-xs text-muted-foreground mr-2">Screen</Label>
              {currentState.isRecording ? (
                <>
                  {currentState.isPaused ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => resumeRecording("screen")}
                      className="gap-1"
                    >
                      <Play className="h-4 w-4" /> Resume
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => pauseRecording("screen")}
                      className="gap-1"
                    >
                      <Square className="h-4 w-4" /> Pause
                    </Button>
                  )}
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => stopRecording("screen")}
                    className="gap-1"
                  >
                    <Square className="h-4 w-4" /> Stop
                  </Button>
                </>
              ) : (
                <Button
                  variant={screenState.blob ? "outline" : "default"}
                  size="sm"
                  onClick={() => startRecording("screen")}
                  disabled={isInitializing || isAnyRecording}
                  className="gap-1 gradient-primary text-primary-foreground border-0 hover:opacity-90"
                >
                  <RecordCircle className="h-4 w-4" /> Record
                </Button>
              )}
              {screenState.blob && !currentState.isRecording && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setPreviewVideoUrl(screenState.previewUrl!);
                    setPreviewType("screen");
                    setShowPreview(true);
                  }}
                  className="gap-1"
                >
                  <Play className="h-4 w-4" /> Preview
                </Button>
              )}
              {currentState.error && (
                <AlertCircle className="h-4 w-4 text-destructive" title={currentState.error} />
              )}
              {currentState.duration > 0 && (
                <span className="text-xs font-mono text-muted-foreground ml-2">
                  {formatDuration(currentState.duration)}
                </span>
              )}
            </div>
          ) : null}

          {/* Combined Controls */}
          {recordingMode === "both" && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-primary/10 border border-primary/20">
              <Label className="text-xs text-primary mr-2">Combined</Label>
              {currentState.isRecording ? (
                <>
                  {currentState.isPaused ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => resumeRecording("both")}
                      className="gap-1"
                    >
                      <Play className="h-4 w-4" /> Resume
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => pauseRecording("both")}
                      className="gap-1"
                    >
                      <Square className="h-4 w-4" /> Pause
                    </Button>
                  )}
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => stopRecording("both")}
                    className="gap-1"
                  >
                    <Square className="h-4 w-4" /> Stop
                  </Button>
                </>
              ) : (
                <Button
                  variant={combinedState.blob ? "outline" : "default"}
                  size="sm"
                  onClick={() => startRecording("both")}
                  disabled={isInitializing || isAnyRecording}
                  className="gap-1 gradient-primary text-primary-foreground border-0 hover:opacity-90"
                >
                  <RecordCircle className="h-4 w-4" /> Record Both
                </Button>
              )}
              {combinedState.blob && !currentState.isRecording && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setPreviewVideoUrl(combinedState.previewUrl!);
                    setPreviewType("both");
                    setShowPreview(true);
                  }}
                  className="gap-1"
                >
                  <Play className="h-4 w-4" /> Preview
                </Button>
              )}
              {currentState.error && (
                <AlertCircle className="h-4 w-4 text-destructive" title={currentState.error} />
              )}
              {currentState.duration > 0 && (
                <span className="text-xs font-mono text-primary ml-2">
                  {formatDuration(currentState.duration)}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Preview Modal */}
      <AnimatePresence>
        {showPreview && previewVideoUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            onClick={() => {
              setShowPreview(false);
              setPreviewVideoUrl(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-4xl max-h-[90vh] bg-card rounded-xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 border-b border-border">
                <h3 className="font-semibold">Recording Preview</h3>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-xs">
                    {previewType === "camera" && <Video className="h-3 w-3 mr-1" />}
                    {previewType === "screen" && <Monitor className="h-3 w-3 mr-1" />}
                    {previewType === "both" && (
                      <>
                        <Video className="h-3 w-3 mr-1" />
                        <Monitor className="h-3 w-3 ml-1 -mt-1" style={{ opacity: 0.6 }} />
                      </>
                    )}
                    {previewType.charAt(0).toUpperCase() + previewType.slice(1)}
                  </Badge>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      setShowPreview(false);
                      setPreviewVideoUrl(null);
                    }}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="relative aspect-video bg-black">
                <video
                  ref={previewVideoRef}
                  src={previewVideoUrl}
                  controls
                  autoPlay
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="p-4 border-t border-border flex items-center justify-end gap-2">
                <a
                  href={previewVideoUrl}
                  download={`interview-${previewType}-${Date.now()}.webm`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" size="sm" className="gap-1">
                    <Download className="h-4 w-4" /> Download
                  </Button>
                </a>
                <Button
                  variant="default"
                  size="sm"
                  onClick={() => {
                    setShowPreview(false);
                    setPreviewVideoUrl(null);
                  }}
                  className="gradient-primary text-primary-foreground border-0 hover:opacity-90 gap-1"
                >
                  <CheckCircle className="h-4 w-4" /> Save & Close
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default VideoInterview;
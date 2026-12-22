import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Mic, Pause, Play, Square, Trash2, Upload, Volume2 } from 'lucide-react';

export interface RecordedVoiceNote {
  dataUrl: string;
  durationSec: number;
  mimeType: string;
}

const MAX_RECORD_SECONDS = 90;
const MAX_AUDIO_DATA_URL_LENGTH = 1_550_000;

const AUDIO_MIME_CANDIDATES = [
  'audio/webm;codecs=opus',
  'audio/webm',
  'audio/mp4',
  'audio/ogg;codecs=opus',
  'audio/ogg',
];

function formatDuration(sec: number): string {
  const safe = Number.isFinite(sec) && sec > 0 ? Math.floor(sec) : 0;
  const mins = Math.floor(safe / 60);
  const rem = safe % 60;
  return `${mins}:${String(rem).padStart(2, '0')}`;
}

function buildWaveformHeights(seed: string, count = 24): number[] {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const bars: number[] = [];
  for (let i = 0; i < count; i += 1) {
    hash = Math.imul(hash ^ (i + 13), 1664525) + 1013904223;
    const normalized = ((hash >>> 0) % 100) / 100;
    const envelope = Math.sin(((i + 1) / (count + 1)) * Math.PI);
    bars.push(Math.round((0.28 + normalized * 0.72 * (0.55 + envelope * 0.45)) * 100));
  }
  return bars;
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read audio recording.'));
    reader.onload = () => resolve(String(reader.result));
    reader.readAsDataURL(blob);
  });
}

// Coordinate single active playback across all rendered voice notes
let pauseActiveVoiceNote: (() => void) | null = null;

interface VoiceNotePlayerProps {
  id: string;
  src: string;
  durationHintSec?: number;
  variant?: 'incoming' | 'outgoing' | 'preview';
}

export function VoiceNotePlayer({
  id,
  src,
  durationHintSec,
  variant = 'incoming',
}: VoiceNotePlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState<number>(durationHintSec ?? 0);
  const [rate, setRate] = useState<1 | 1.5 | 2>(1);
  const [playbackError, setPlaybackError] = useState<string | null>(null);

  const bars = useMemo(() => buildWaveformHeights(id || src.slice(-24), 24), [id, src]);
  const progress = duration > 0 ? Math.min(1, currentTime / duration) : 0;

  useEffect(() => {
    return () => {
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
      }
    };
  }, []);

  function pauseSelf() {
    const audio = audioRef.current;
    if (audio && !audio.paused) {
      audio.pause();
    }
    setPlaying(false);
  }

  async function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;
    setPlaybackError(null);

    if (!audio.paused) {
      audio.pause();
      setPlaying(false);
      return;
    }

    if (pauseActiveVoiceNote && pauseActiveVoiceNote !== pauseSelf) {
      pauseActiveVoiceNote();
    }
    pauseActiveVoiceNote = pauseSelf;

    try {
      audio.playbackRate = rate;
      await audio.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
      setPlaybackError('Audio cannot play on this device.');
    }
  }

  function handleSeek(ratio: number) {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(duration) || duration <= 0) return;
    const clamped = Math.max(0, Math.min(1, ratio));
    audio.currentTime = clamped * duration;
    setCurrentTime(audio.currentTime);
  }

  function cycleSpeed() {
    const next: 1 | 1.5 | 2 = rate === 1 ? 1.5 : rate === 1.5 ? 2 : 1;
    setRate(next);
    if (audioRef.current) {
      audioRef.current.playbackRate = next;
    }
  }

  const isOutgoing = variant === 'outgoing';
  const trackActiveClass = isOutgoing
    ? 'bg-white dark:bg-emerald-100'
    : 'bg-emerald-600 dark:bg-emerald-400';
  const trackIdleClass = isOutgoing
    ? 'bg-white/35 dark:bg-emerald-100/30'
    : 'bg-slate-300 dark:bg-slate-700';

  return (
    <div className="min-w-[216px] max-w-[280px] space-y-1">
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const el = e.currentTarget;
          if (Number.isFinite(el.duration) && el.duration > 0) {
            setDuration(el.duration);
          } else if (durationHintSec) {
            setDuration(durationHintSec);
          }
        }}
        onTimeUpdate={(e) => {
          const el = e.currentTarget;
          setCurrentTime(el.currentTime);
          if (Number.isFinite(el.duration) && el.duration > 0 && el.duration !== duration) {
            setDuration(el.duration);
          }
        }}
        onEnded={() => {
          setPlaying(false);
          setCurrentTime(0);
          if (pauseActiveVoiceNote === pauseSelf) pauseActiveVoiceNote = null;
        }}
        onError={() => {
          setPlaying(false);
          setPlaybackError('Audio format unsupported here.');
        }}
      />

      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? 'Pause voice note' : 'Play voice note'}
          className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 press-feedback ${
            isOutgoing
              ? 'bg-white text-emerald-700 hover:bg-emerald-50'
              : 'bg-emerald-600 text-white hover:bg-emerald-700'
          }`}
        >
          {playing ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
        </button>

        <div className="flex-1 min-w-0 space-y-1">
          <div
            role="slider"
            tabIndex={0}
            aria-label="Seek voice note"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            aria-valuenow={Math.round(currentTime)}
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              handleSeek((e.clientX - rect.left) / Math.max(1, rect.width));
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') handleSeek(progress + 0.1);
              if (e.key === 'ArrowLeft') handleSeek(progress - 0.1);
            }}
            className="h-7 flex items-center gap-[3px] cursor-pointer select-none"
          >
            {bars.map((heightPct, idx) => {
              const active = idx / bars.length <= progress;
              return (
                <span
                  key={idx}
                  className={`flex-1 rounded-full transition-colors ${active ? trackActiveClass : trackIdleClass}`}
                  style={{ height: `${Math.max(18, heightPct)}%` }}
                />
              );
            })}
          </div>

          <div
            className={`flex items-center justify-between text-[11px] font-medium tabular-nums ${
              isOutgoing ? 'text-emerald-50/90' : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            <span className="inline-flex items-center gap-1">
              <Volume2 className="w-3 h-3 opacity-80" />
              {playing ? formatDuration(currentTime) : formatDuration(duration || durationHintSec || 0)}
            </span>
            <button
              type="button"
              onClick={cycleSpeed}
              aria-label={`Playback speed ${rate}x`}
              className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold transition-colors ${
                isOutgoing
                  ? 'bg-white/20 hover:bg-white/30 text-white'
                  : 'bg-slate-200/80 dark:bg-slate-800 hover:bg-slate-300/80 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200'
              }`}
            >
              {rate}×
            </button>
          </div>
        </div>
      </div>

      {playbackError && (
        <p className={`text-[11px] ${isOutgoing ? 'text-amber-100' : 'text-rose-600 dark:text-rose-400'}`}>
          {playbackError}
        </p>
      )}
    </div>
  );
}

interface VoiceNoteTriggerProps {
  disabled?: boolean;
  onRecordingStateChange?: (recording: boolean) => void;
  onRecorded: (note: RecordedVoiceNote) => void;
  onError: (message: string) => void;
}

export function VoiceNoteRecorderControl({
  disabled,
  onRecordingStateChange,
  onRecorded,
  onError,
}: VoiceNoteTriggerProps) {
  const [recording, setRecording] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const startMsRef = useRef<number>(0);
  const canceledRef = useRef(false);
  const fileFallbackRef = useRef<HTMLInputElement | null>(null);

  function cleanupStream() {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        track.stop();
      }
      streamRef.current = null;
    }
    recorderRef.current = null;
  }

  useEffect(() => {
    return () => {
      canceledRef.current = true;
      if (recorderRef.current && recorderRef.current.state !== 'inactive') {
        try {
          recorderRef.current.stop();
        } catch {
          // Ignore teardown errors
        }
      }
      cleanupStream();
    };
  }, []);

  async function startRecording() {
    if (disabled || recording) return;
    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === 'undefined'
    ) {
      // Fall back to file picker if live recording isn't supported
      fileFallbackRef.current?.click();
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const supportedMime = AUDIO_MIME_CANDIDATES.find((mime) => {
        try {
          return MediaRecorder.isTypeSupported(mime);
        } catch {
          return false;
        }
      });

      const recorder = supportedMime
        ? new MediaRecorder(stream, { mimeType: supportedMime, audioBitsPerSecond: 48_000 })
        : new MediaRecorder(stream);

      chunksRef.current = [];
      canceledRef.current = false;
      recorderRef.current = recorder;

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          chunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = async () => {
        const wasCanceled = canceledRef.current;
        const durationSec = Math.max(1, Math.round((Date.now() - startMsRef.current) / 1000));
        const finalMime = recorder.mimeType || supportedMime || 'audio/webm';
        cleanupStream();
        setRecording(false);
        setElapsedSec(0);
        onRecordingStateChange?.(false);

        if (wasCanceled || chunksRef.current.length === 0) return;

        try {
          const blob = new Blob(chunksRef.current, { type: finalMime });
          const dataUrl = await blobToDataUrl(blob);
          if (dataUrl.length > MAX_AUDIO_DATA_URL_LENGTH) {
            onError('Recording is too large. Please keep voice notes under ~60 seconds.');
            return;
          }
          onRecorded({ dataUrl, durationSec, mimeType: finalMime });
        } catch (err) {
          onError(err instanceof Error ? err.message : 'Unable to save voice note.');
        }
      };

      startMsRef.current = Date.now();
      setElapsedSec(0);
      setRecording(true);
      onRecordingStateChange?.(true);
      recorder.start(250);

      timerRef.current = window.setInterval(() => {
        const secs = Math.floor((Date.now() - startMsRef.current) / 1000);
        setElapsedSec(secs);
        if (secs >= MAX_RECORD_SECONDS && recorderRef.current?.state === 'recording') {
          recorderRef.current.stop();
        }
      }, 250);
    } catch {
      cleanupStream();
      setRecording(false);
      onRecordingStateChange?.(false);
      onError('Microphone access was blocked or unavailable. You can upload an audio clip instead.');
    }
  }

  function stopRecording(cancel = false) {
    canceledRef.current = cancel;
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      recorderRef.current.stop();
    } else {
      cleanupStream();
      setRecording(false);
      setElapsedSec(0);
      onRecordingStateChange?.(false);
    }
  }

  async function handleFallbackAudioFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('audio/')) {
      onError('Please select a valid audio file.');
      return;
    }
    try {
      const dataUrl = await blobToDataUrl(file);
      if (dataUrl.length > MAX_AUDIO_DATA_URL_LENGTH) {
        onError('Audio clip is too large (max ~1.1 MB). Record a shorter clip.');
        return;
      }
      onRecorded({
        dataUrl,
        durationSec: 1,
        mimeType: file.type || 'audio/webm',
      });
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Unable to attach audio clip.');
    }
  }

  if (recording) {
    return (
      <div className="flex-1 flex items-center gap-3 min-h-[44px] px-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800/80">
        <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse shrink-0" />
        <span className="text-xs font-bold text-rose-700 dark:text-rose-300 tabular-nums shrink-0">
          {formatDuration(elapsedSec)}
        </span>

        <div className="flex-1 flex items-center gap-1 h-5 overflow-hidden" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
            <span
              key={i}
              className="w-1 h-full rounded-full bg-rose-400/90 dark:bg-rose-400 animate-voice-wave"
              style={{ animationDelay: `${i * 80}ms` }}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => stopRecording(true)}
          aria-label="Cancel voice recording"
          className="w-9 h-9 rounded-full hover:bg-rose-100 dark:hover:bg-rose-900/60 text-rose-700 dark:text-rose-300 flex items-center justify-center shrink-0"
        >
          <Trash2 className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => stopRecording(false)}
          aria-label="Stop and preview voice note"
          className="min-h-[36px] px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-1.5 shrink-0 press-feedback"
        >
          <Square className="w-3 h-3 fill-current" />
          <span>Stop</span>
        </button>
      </div>
    );
  }

  return (
    <>
      <input
        ref={fileFallbackRef}
        type="file"
        accept="audio/*"
        onChange={handleFallbackAudioFile}
        className="hidden"
      />
      <button
        type="button"
        disabled={disabled}
        onClick={() => void startRecording()}
        title="Record voice note"
        aria-label="Record voice note"
        className="w-11 h-11 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 dark:hover:bg-slate-700 flex items-center justify-center shrink-0 disabled:opacity-40 press-feedback"
      >
        <Mic className="w-5 h-5" />
      </button>
    </>
  );
}

export function VoiceNotePendingPreview({
  note,
  onRemove,
}: {
  note: RecordedVoiceNote;
  onRemove: () => void;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white dark:bg-slate-800 border border-emerald-200/80 dark:border-emerald-800/60 px-3 py-2.5">
      <div className="flex-1 min-w-0">
        <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 mb-1 flex items-center gap-1.5">
          <Upload className="w-3 h-3" />
          <span>Voice note ready ({formatDuration(note.durationSec)})</span>
        </div>
        <VoiceNotePlayer
          id={`preview-${note.durationSec}`}
          src={note.dataUrl}
          durationHintSec={note.durationSec}
          variant="preview"
        />
      </div>
      <button
        type="button"
        onClick={onRemove}
        aria-label="Remove voice note"
        className="w-9 h-9 rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-center shrink-0"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
}

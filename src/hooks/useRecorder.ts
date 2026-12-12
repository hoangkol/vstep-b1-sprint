import { useCallback, useEffect, useRef, useState } from 'react';

export interface RecordedClip {
  audioUrl: string;
  mimeType: string;
  durationSec: number;
}

function pickSupportedMimeType(): string {
  if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
    return '';
  }
  const candidates = [
    'audio/mp4',
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/ogg;codecs=opus',
  ];
  for (const type of candidates) {
    if (MediaRecorder.isTypeSupported(type)) return type;
  }
  return '';
}

interface SpeechRecInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: { results: ArrayLike<{ 0: { transcript: string }; isFinal: boolean }> }) => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export function useRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [micError, setMicError] = useState('');
  const [clip, setClip] = useState<RecordedClip | null>(null);
  const [volumeBars, setVolumeBars] = useState<number[]>([15, 20, 18, 25, 20, 16, 22, 14]);
  const [liveTranscript, setLiveTranscript] = useState('');

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const startedAtRef = useRef<number>(0);
  const recognitionRef = useRef<SpeechRecInstance | null>(null);
  const mimeTypeRef = useRef<string>('');
  const onStopCallbackRef = useRef<((recorded: RecordedClip) => void) | null>(null);

  const cleanupAudioGraph = useCallback(() => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
      recognitionRef.current = null;
    }
    setVolumeBars([15, 20, 15, 20, 15, 20, 15, 20]);
  }, []);

  useEffect(() => {
    return () => {
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        try {
          mediaRecorderRef.current.stop();
        } catch {
          // ignore
        }
      }
      cleanupAudioGraph();
    };
  }, [cleanupAudioGraph]);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        cleanupAudioGraph();
      }
    } else {
      cleanupAudioGraph();
    }
    setIsRecording(false);
  }, [cleanupAudioGraph]);

  const startRecording = useCallback(
    async (options?: { enableTranscript?: boolean; onRecorded?: (recorded: RecordedClip) => void }) => {
      setMicError('');
      setLiveTranscript('');
      onStopCallbackRef.current = options?.onRecorded ?? null;

      if (
        typeof navigator === 'undefined' ||
        !navigator.mediaDevices ||
        typeof navigator.mediaDevices.getUserMedia !== 'function'
      ) {
        setMicError(
          'Trình duyệt hoặc ứng dụng này không hỗ trợ ghi âm micro (hãy mở bằng Chrome/Safari trên HTTPS).'
        );
        return false;
      }

      if (typeof MediaRecorder === 'undefined') {
        setMicError(
          'Thiết bị chưa hỗ trợ MediaRecorder. Bạn vẫn có thể luyện nói theo đồng hồ đếm ngược!'
        );
        return false;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
          },
        });
        streamRef.current = stream;

        // AudioContext volume visualizer (explicitly resume for Safari/iOS)
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          if (ctx.state === 'suspended') {
            await ctx.resume().catch(() => {});
          }
          audioCtxRef.current = ctx;
          const source = ctx.createMediaStreamSource(stream);
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 32;
          source.connect(analyser);
          const dataArray = new Uint8Array(analyser.frequencyBinCount);

          const updateBars = () => {
            analyser.getByteFrequencyData(dataArray);
            const next = Array.from({ length: 8 }, (_, idx) => {
              const val = dataArray[idx % dataArray.length] || 0;
              return Math.max(12, Math.min(100, Math.round((val / 255) * 100)));
            });
            setVolumeBars(next);
            animFrameRef.current = requestAnimationFrame(updateBars);
          };
          updateBars();
        }

        const chosenMime = pickSupportedMimeType();
        mimeTypeRef.current = chosenMime;
        const recorder = chosenMime
          ? new MediaRecorder(stream, { mimeType: chosenMime })
          : new MediaRecorder(stream);

        chunksRef.current = [];
        startedAtRef.current = Date.now();

        recorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) chunksRef.current.push(e.data);
        };

        recorder.onstop = () => {
          const actualMime = recorder.mimeType || mimeTypeRef.current || 'audio/webm';
          const blob = new Blob(chunksRef.current, { type: actualMime });
          const durationSec = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000));
          cleanupAudioGraph();
          setIsRecording(false);

          if (blob.size > 0) {
            const url = URL.createObjectURL(blob);
            const newClip: RecordedClip = { audioUrl: url, mimeType: actualMime, durationSec };
            setClip((prev) => {
              if (prev?.audioUrl) URL.revokeObjectURL(prev.audioUrl);
              return newClip;
            });
            onStopCallbackRef.current?.(newClip);
          }
        };

        mediaRecorderRef.current = recorder;
        recorder.start(250);
        setIsRecording(true);

        // Optional free Web Speech Recognition for live transcript
        if (options?.enableTranscript) {
          const SpeechRec =
            (window as unknown as { SpeechRecognition?: new () => SpeechRecInstance })
              .SpeechRecognition ||
            (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecInstance })
              .webkitSpeechRecognition;
          if (SpeechRec) {
            try {
              const rec = new SpeechRec();
              rec.lang = 'en-US';
              rec.continuous = true;
              rec.interimResults = true;
              rec.onresult = (event) => {
                let txt = '';
                for (let i = 0; i < event.results.length; i += 1) {
                  txt += event.results[i][0].transcript + ' ';
                }
                setLiveTranscript(txt.trim());
              };
              rec.onerror = () => {};
              rec.start();
              recognitionRef.current = rec;
            } catch {
              // Optional feature: fail silently
            }
          }
        }

        return true;
      } catch (err) {
        cleanupAudioGraph();
        setIsRecording(false);
        const msg = err instanceof Error ? err.name : '';
        if (msg === 'NotAllowedError' || msg === 'PermissionDeniedError') {
          setMicError(
            'Bạn đã từ chối quyền Micro. Hãy bấm biểu tượng ổ khóa trên thanh địa chỉ để cho phép Micro rồi thử lại.'
          );
        } else if (msg === 'NotFoundError') {
          setMicError(
            'Không tìm thấy thiết bị Micro trên máy. Hãy cắm tai nghe có mic hoặc bật mic của máy.'
          );
        } else {
          setMicError(
            'Không thể khởi động Micro trong trình duyệt hiện tại. Nếu đang mở trong Zalo/Facebook, hãy chọn "Mở bằng Chrome / Safari".'
          );
        }
        return false;
      }
    },
    [cleanupAudioGraph]
  );

  const clearClip = useCallback(() => {
    setClip((prev) => {
      if (prev?.audioUrl) URL.revokeObjectURL(prev.audioUrl);
      return null;
    });
    setLiveTranscript('');
  }, []);

  return {
    isRecording,
    micError,
    clip,
    volumeBars,
    liveTranscript,
    startRecording,
    stopRecording,
    clearClip,
    setMicError,
  };
}

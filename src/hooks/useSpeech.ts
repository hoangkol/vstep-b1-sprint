import { useCallback, useEffect, useRef, useState } from 'react';
import { LISTENING_AUDIO_MAP } from '../data/audioManifest';
import type { ListeningLine } from '../types/vstep';

export interface SpeakTextOptions {
  audioUrl?: string;
  rate?: number;
  onEnded?: () => void;
}

export function useSpeech() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [activeLineIndex, setActiveLineIndex] = useState<number>(-1);
  const [currentUrl, setCurrentUrl] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioError, setAudioError] = useState('');
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  const cancelledRef = useRef(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const onAudioEndedRef = useRef<(() => void) | null>(null);
  const fallbackOnErrorRef = useRef<(() => void) | null>(null);

  const ttsSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  // MP3 HTML5 Audio is universally supported on all browsers & mobile apps
  const isSupported = true;

  const ensureAudioElement = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (!audioRef.current) {
      const audio = new Audio();
      audio.preload = 'auto';

      audio.addEventListener('loadedmetadata', () => {
        setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
      });
      audio.addEventListener('timeupdate', () => {
        setCurrentTime(audio.currentTime || 0);
      });
      audio.addEventListener('ended', () => {
        setIsSpeaking(false);
        setCurrentUrl(null);
        setCurrentTime(0);
        const cb = onAudioEndedRef.current;
        onAudioEndedRef.current = null;
        cb?.();
      });
      audio.addEventListener('error', () => {
        setIsSpeaking(false);
        setCurrentUrl(null);
        const fb = fallbackOnErrorRef.current;
        fallbackOnErrorRef.current = null;
        if (fb) {
          fb();
        } else {
          setAudioError('Không thể tải file âm thanh. Vui lòng kiểm tra kết nối mạng.');
        }
      });

      audioRef.current = audio;
    }
    return audioRef.current;
  }, []);

  useEffect(() => {
    if (!ttsSupported) return;
    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      if (list.length > 0) setVoices(list);
    };
    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
      }
    };
  }, [ttsSupported]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
      if (ttsSupported && window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
      }
    };
  }, [ttsSupported]);

  const pickEnglishVoice = useCallback(
    (speaker?: ListeningLine['speaker']) => {
      const enVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
      if (enVoices.length === 0) return null;
      if (speaker === 'Man' || speaker === 'Speaker A') {
        const male = enVoices.find((v) =>
          /david|mark|george|daniel|ryan|guy|male/i.test(v.name)
        );
        if (male) return male;
      }
      if (speaker === 'Woman' || speaker === 'Speaker B') {
        const female = enVoices.find((v) =>
          /zira|hazel|samantha|jenny|aria|libby|female/i.test(v.name)
        );
        if (female) return female;
      }
      return enVoices.find((v) => v.lang.toLowerCase().includes('gb')) || enVoices[0];
    },
    [voices]
  );

  const stop = useCallback(() => {
    cancelledRef.current = true;
    onAudioEndedRef.current = null;
    fallbackOnErrorRef.current = null;

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (ttsSupported && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) {
      window.speechSynthesis.cancel();
    }
    activeUtteranceRef.current = null;
    setIsSpeaking(false);
    setActiveLineIndex(-1);
    setCurrentUrl(null);
    setCurrentTime(0);
  }, [ttsSupported]);

  const speakWithWebSpeech = useCallback(
    (text: string, rate = 0.95, onEnded?: () => void) => {
      if (!ttsSupported) {
        setAudioError('Thiết bị không hỗ trợ đọc giọng nói dự phòng.');
        return;
      }
      cancelledRef.current = false;
      const needCancel = window.speechSynthesis.speaking || window.speechSynthesis.pending;
      if (needCancel) {
        window.speechSynthesis.cancel();
      }

      const startSpeak = () => {
        if (cancelledRef.current) return;
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'en-US';
        utter.rate = rate;
        const voice = pickEnglishVoice();
        if (voice) utter.voice = voice;

        utter.onstart = () => setIsSpeaking(true);
        utter.onend = () => {
          activeUtteranceRef.current = null;
          setIsSpeaking(false);
          onEnded?.();
        };
        utter.onerror = () => {
          activeUtteranceRef.current = null;
          setIsSpeaking(false);
        };
        activeUtteranceRef.current = utter;
        window.speechSynthesis.speak(utter);
      };

      if (needCancel) {
        window.setTimeout(startSpeak, 65);
      } else {
        startSpeak();
      }
    },
    [ttsSupported, pickEnglishVoice]
  );

  const playAudioUrl = useCallback(
    (
      url: string,
      options?: { rate?: number; onEnded?: () => void; fallbackText?: string }
    ) => {
      const audio = ensureAudioElement();
      if (!audio) {
        if (options?.fallbackText) {
          speakWithWebSpeech(options.fallbackText, options.rate ?? 0.95, options.onEnded);
        }
        return;
      }

      setAudioError('');
      cancelledRef.current = false;
      if (ttsSupported && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) {
        window.speechSynthesis.cancel();
      }

      onAudioEndedRef.current = options?.onEnded ?? null;
      fallbackOnErrorRef.current = options?.fallbackText
        ? () => speakWithWebSpeech(options.fallbackText!, options.rate ?? 0.95, options.onEnded)
        : null;

      audio.pause();
      audio.src = url;
      audio.currentTime = 0;
      audio.playbackRate = options?.rate ?? 1.0;

      setCurrentUrl(url);
      setCurrentTime(0);
      setDuration(0);

      audio
        .play()
        .then(() => {
          setIsSpeaking(true);
        })
        .catch(() => {
          // If browser blocks playback or MP3 fails, try fallback text if available
          setIsSpeaking(false);
          setCurrentUrl(null);
          if (options?.fallbackText) {
            speakWithWebSpeech(options.fallbackText, options.rate ?? 0.95, options.onEnded);
          } else {
            setAudioError(
              'Trình duyệt đang chặn tự động phát hoặc không tải được audio. Hãy bấm lại nút Phát.'
            );
          }
        });
    },
    [ensureAudioElement, speakWithWebSpeech, ttsSupported]
  );

  const speakText = useCallback(
    (text: string, optionsOrRate: number | SpeakTextOptions = 0.95) => {
      const opts: SpeakTextOptions =
        typeof optionsOrRate === 'number' ? { rate: optionsOrRate } : optionsOrRate;
      const rate = opts.rate ?? 1.0;

      if (opts.audioUrl) {
        playAudioUrl(opts.audioUrl, {
          rate,
          onEnded: opts.onEnded,
          fallbackText: text,
        });
        return;
      }
      speakWithWebSpeech(text, rate, opts.onEnded);
    },
    [playAudioUrl, speakWithWebSpeech]
  );

  const speakSequence = useCallback(
    (lines: ListeningLine[], rate = 0.95, onComplete?: () => void) => {
      if (!ttsSupported || lines.length === 0) return;
      cancelledRef.current = false;
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }

      let idx = 0;
      setIsSpeaking(true);

      const speakNext = () => {
        if (cancelledRef.current || idx >= lines.length) {
          activeUtteranceRef.current = null;
          setIsSpeaking(false);
          setActiveLineIndex(-1);
          if (!cancelledRef.current) onComplete?.();
          return;
        }

        const line = lines[idx];
        setActiveLineIndex(idx);
        const utter = new SpeechSynthesisUtterance(line.text);
        utter.lang = 'en-US';
        utter.rate = rate;
        utter.pitch =
          line.speaker === 'Man' || speakerIsMale(line.speaker)
            ? 0.92
            : line.speaker === 'Woman' || line.speaker === 'Speaker B'
              ? 1.08
              : 1.0;

        const voice = pickEnglishVoice(line.speaker);
        if (voice) utter.voice = voice;

        utter.onend = () => {
          idx += 1;
          window.setTimeout(speakNext, 350);
        };
        utter.onerror = () => {
          activeUtteranceRef.current = null;
          setIsSpeaking(false);
          setActiveLineIndex(-1);
        };
        activeUtteranceRef.current = utter;
        window.speechSynthesis.speak(utter);
      };

      window.setTimeout(speakNext, 65);
    },
    [ttsSupported, pickEnglishVoice]
  );

  const playListeningTrack = useCallback(
    (trackId: string, lines: ListeningLine[], rate = 0.95, onComplete?: () => void) => {
      const mp3Url = LISTENING_AUDIO_MAP[trackId];
      if (mp3Url) {
        const audio = ensureAudioElement();
        if (audio) {
          setAudioError('');
          cancelledRef.current = false;
          onAudioEndedRef.current = onComplete ?? null;
          fallbackOnErrorRef.current = () => speakSequence(lines, rate, onComplete);

          audio.pause();
          audio.src = mp3Url;
          audio.currentTime = 0;
          audio.playbackRate = rate;
          setCurrentUrl(mp3Url);
          setCurrentTime(0);
          setDuration(0);

          audio
            .play()
            .then(() => {
              setIsSpeaking(true);
            })
            .catch(() => {
              setIsSpeaking(false);
              setCurrentUrl(null);
              speakSequence(lines, rate, onComplete);
            });
          return;
        }
      }
      speakSequence(lines, rate, onComplete);
    },
    [ensureAudioElement, speakSequence]
  );

  const seekAudio = useCallback((timeSec: number) => {
    if (audioRef.current && Number.isFinite(audioRef.current.duration)) {
      audioRef.current.currentTime = Math.max(
        0,
        Math.min(timeSec, audioRef.current.duration)
      );
      setCurrentTime(audioRef.current.currentTime);
    }
  }, []);

  const setAudioRate = useCallback((rate: number) => {
    if (audioRef.current) {
      audioRef.current.playbackRate = rate;
    }
  }, []);

  return {
    isSupported,
    ttsSupported,
    isSpeaking,
    activeLineIndex,
    currentUrl,
    currentTime,
    duration,
    audioError,
    speakText,
    playAudioUrl,
    playListeningTrack,
    speakSequence,
    seekAudio,
    setAudioRate,
    stop,
  };
}

function speakerIsMale(speaker: ListeningLine['speaker']): boolean {
  return speaker === 'Speaker A' || speaker === 'Lecturer';
}

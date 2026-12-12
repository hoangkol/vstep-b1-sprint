import { useCallback, useEffect, useRef, useState } from 'react';
import type { ListeningLine } from '../types/vstep';

export function useSpeech() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [activeLineIndex, setActiveLineIndex] = useState<number>(-1);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const cancelledRef = useRef(false);

  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => {
    if (!isSupported) return;
    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      if (list.length > 0) setVoices(list);
    };
    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
      window.speechSynthesis.cancel();
    };
  }, [isSupported]);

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
    if (isSupported) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setActiveLineIndex(-1);
  }, [isSupported]);

  const speakText = useCallback(
    (text: string, rate = 0.95) => {
      if (!isSupported) return;
      cancelledRef.current = false;
      window.speechSynthesis.cancel();

      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      utter.rate = rate;
      const voice = pickEnglishVoice();
      if (voice) utter.voice = voice;

      utter.onstart = () => setIsSpeaking(true);
      utter.onend = () => setIsSpeaking(false);
      utter.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utter);
    },
    [isSupported, pickEnglishVoice]
  );

  const speakSequence = useCallback(
    (lines: ListeningLine[], rate = 0.95, onComplete?: () => void) => {
      if (!isSupported || lines.length === 0) return;
      cancelledRef.current = false;
      window.speechSynthesis.cancel();

      let idx = 0;
      setIsSpeaking(true);

      const speakNext = () => {
        if (cancelledRef.current || idx >= lines.length) {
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
          line.speaker === 'Man' || line.speaker === 'Speaker A'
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
          setIsSpeaking(false);
          setActiveLineIndex(-1);
        };
        window.speechSynthesis.speak(utter);
      };

      speakNext();
    },
    [isSupported, pickEnglishVoice]
  );

  return {
    isSupported,
    isSpeaking,
    activeLineIndex,
    speakText,
    speakSequence,
    stop,
  };
}

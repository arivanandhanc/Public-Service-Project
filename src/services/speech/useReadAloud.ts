'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { LocaleCode } from '@/types';
import { getLocaleMeta } from '@/i18n/config';

/**
 * Text-to-speech via the browser's SpeechSynthesis API. Used by the
 * "Read it to me" accessibility feature. Degrades to `unsupported` cleanly.
 */
export function useReadAloud(locale: LocaleCode) {
  const [speaking, setSpeaking] = useState(false);
  const [supported, setSupported] = useState(true);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSupported(false);
    }
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speak = useCallback(
    (text: string) => {
      if (!('speechSynthesis' in window)) {
        setSupported(false);
        return;
      }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = getLocaleMeta(locale).speechTag;
      u.rate = 0.95; // slightly slower for clarity
      u.onend = () => setSpeaking(false);
      u.onerror = () => setSpeaking(false);

      // Prefer a voice matching the locale if the platform provides one.
      const voices = window.speechSynthesis.getVoices();
      const match = voices.find((v) => v.lang?.toLowerCase().startsWith(locale));
      if (match) u.voice = match;

      utteranceRef.current = u;
      setSpeaking(true);
      window.speechSynthesis.speak(u);
    },
    [locale],
  );

  const stop = useCallback(() => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setSpeaking(false);
  }, []);

  return { supported, speaking, speak, stop };
}

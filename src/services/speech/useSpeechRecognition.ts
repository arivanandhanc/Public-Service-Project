'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { LocaleCode } from '@/types';
import { getLocaleMeta } from '@/i18n/config';

export type SpeechStatus = 'idle' | 'listening' | 'unsupported' | 'denied' | 'error';

/**
 * Browser-native speech recognition, wrapped as a graceful progressive
 * enhancement. If the API is missing or permission is denied, the consumer
 * falls back to typing — voice is never the ONLY way in.
 *
 * This is the `browser` SpeechProvider. A server-backed provider (Google/Azure)
 * can be added behind the same hook shape without changing the UI.
 */
export function useSpeechRecognition(locale: LocaleCode) {
  const [status, setStatus] = useState<SpeechStatus>('idle');
  const [transcript, setTranscript] = useState('');
  const [interim, setInterim] = useState('');
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const supportedRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
    supportedRef.current = Boolean(Ctor);
    if (!Ctor) setStatus('unsupported');
    return () => {
      recognitionRef.current?.abort();
    };
  }, []);

  const start = useCallback(() => {
    const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Ctor) {
      setStatus('unsupported');
      return;
    }
    const rec = new Ctor();
    rec.lang = getLocaleMeta(locale).speechTag;
    rec.continuous = true;
    rec.interimResults = true;
    rec.maxAlternatives = 1;

    rec.onstart = () => setStatus('listening');
    rec.onerror = (e) => {
      setStatus(e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'denied' : 'error');
    };
    rec.onend = () => setStatus((s) => (s === 'listening' ? 'idle' : s));
    rec.onresult = (event) => {
      let finalText = '';
      let interimText = '';
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i];
        const alt = result[0];
        if (result.isFinal) finalText += alt.transcript;
        else interimText += alt.transcript;
      }
      if (finalText) setTranscript((prev) => (prev ? `${prev} ${finalText}` : finalText).trim());
      setInterim(interimText);
    };

    setTranscript('');
    setInterim('');
    try {
      rec.start();
      recognitionRef.current = rec;
    } catch {
      setStatus('error');
    }
  }, [locale]);

  const stop = useCallback(() => {
    recognitionRef.current?.stop();
    setInterim('');
    setStatus('idle');
  }, []);

  const reset = useCallback(() => {
    setTranscript('');
    setInterim('');
  }, []);

  return {
    supported: supportedRef.current,
    status,
    transcript,
    interim,
    setTranscript,
    start,
    stop,
    reset,
  };
}

'use client';

import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';

interface A11yState {
  fontScale: number; // 1 = 100%
  highContrast: boolean;
  reduceMotion: boolean;
  simpleMode: boolean;
}

interface A11yContextValue extends A11yState {
  increaseFont: () => void;
  decreaseFont: () => void;
  toggleContrast: () => void;
  toggleMotion: () => void;
  toggleSimpleMode: () => void;
  reset: () => void;
}

const DEFAULTS: A11yState = {
  fontScale: 1,
  highContrast: false,
  reduceMotion: false,
  simpleMode: false,
};

const STORAGE_KEY = 'janseva.a11y';
const MIN_SCALE = 0.9;
const MAX_SCALE = 1.6;
const STEP = 0.1;

const A11yContext = createContext<A11yContextValue | null>(null);

export function A11yProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<A11yState>(DEFAULTS);

  // Restore saved preferences; also respect the OS reduced-motion setting.
  useEffect(() => {
    let restored = DEFAULTS;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) restored = { ...DEFAULTS, ...JSON.parse(raw) };
    } catch {
      /* ignore */
    }
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      restored = { ...restored, reduceMotion: true };
    }
    setState(restored);
  }, []);

  // Reflect state onto <html> so CSS can react, and persist.
  useEffect(() => {
    const el = document.documentElement;
    el.style.setProperty('--font-scale', String(state.fontScale));
    el.dataset.contrast = state.highContrast ? 'high' : 'normal';
    el.dataset.motion = state.reduceMotion ? 'reduce' : 'full';
    el.dataset.simple = state.simpleMode ? 'on' : 'off';
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* ignore */
    }
  }, [state]);

  const clampScale = (n: number) => Math.min(MAX_SCALE, Math.max(MIN_SCALE, Math.round(n * 10) / 10));

  const value = useMemo<A11yContextValue>(
    () => ({
      ...state,
      increaseFont: () => setState((s) => ({ ...s, fontScale: clampScale(s.fontScale + STEP) })),
      decreaseFont: () => setState((s) => ({ ...s, fontScale: clampScale(s.fontScale - STEP) })),
      toggleContrast: () => setState((s) => ({ ...s, highContrast: !s.highContrast })),
      toggleMotion: () => setState((s) => ({ ...s, reduceMotion: !s.reduceMotion })),
      toggleSimpleMode: () => setState((s) => ({ ...s, simpleMode: !s.simpleMode })),
      reset: () => setState(DEFAULTS),
    }),
    [state],
  );

  return <A11yContext.Provider value={value}>{children}</A11yContext.Provider>;
}

export function useA11y(): A11yContextValue {
  const ctx = useContext(A11yContext);
  if (!ctx) throw new Error('useA11y must be used within an A11yProvider');
  return ctx;
}

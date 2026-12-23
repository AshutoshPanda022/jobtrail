import { useEffect, useState } from 'react';

/**
 * Works like useState, but also saves the value to localStorage so it
 * survives a page refresh. The initial value is read once, lazily.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = window.localStorage.getItem(key);
      return saved !== null ? (JSON.parse(saved) as T) : initialValue;
    } catch {
      return initialValue; // corrupted or blocked storage: fall back
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage full or disabled (e.g. private mode). The app still works in memory.
    }
  }, [key, value]);

  return [value, setValue] as const;
}

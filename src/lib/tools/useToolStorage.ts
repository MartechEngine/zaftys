import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Browser-local persistence hook for zero-login free tools.
 * Debounces writes (250ms) and avoids re-persisting immediately after clear().
 */
export function useToolStorage<T>(storageKey: string, initialValue: T) {
  const initialRef = useRef(initialValue);
  initialRef.current = initialValue;
  const skipNextPersistRef = useRef(false);

  const [value, setValue] = useState<T>(() => {
    if (typeof window === "undefined") return initialValue;
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (!raw) return initialValue;
      const parsed = JSON.parse(raw) as Partial<T>;
      if (typeof initialValue === "object" && initialValue !== null && !Array.isArray(initialValue)) {
        return { ...initialValue, ...parsed };
      }
      return parsed as T;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (skipNextPersistRef.current) {
      skipNextPersistRef.current = false;
      return;
    }
    const timer = window.setTimeout(() => {
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(value));
      } catch {
        // Ignore storage quota or private-mode errors
      }
    }, 250);
    return () => window.clearTimeout(timer);
  }, [storageKey, value]);

  const clear = useCallback(() => {
    skipNextPersistRef.current = true;
    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem(storageKey);
      } catch {
        // Ignore
      }
    }
    setValue(initialRef.current);
  }, [storageKey]);

  return [value, setValue, clear] as const;
}

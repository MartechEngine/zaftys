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
      const parsed = JSON.parse(raw) as unknown;
      if (typeof initialValue === "object" && initialValue !== null && !Array.isArray(initialValue)) {
        if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
          return initialValue;
        }
        const safeMerged = { ...initialValue } as Record<string, unknown>;
        const parsedObj = parsed as Record<string, unknown>;
        for (const key of Object.keys(initialValue as Record<string, unknown>)) {
          if (!(key in parsedObj)) continue;
          const initVal = (initialValue as Record<string, unknown>)[key];
          const nextVal = parsedObj[key];
          if (nextVal === null || nextVal === undefined) continue;
          if (Array.isArray(initVal) && !Array.isArray(nextVal)) continue;
          if (typeof initVal === "number" && (typeof nextVal !== "number" || !Number.isFinite(nextVal))) continue;
          if (typeof initVal === "boolean" && typeof nextVal !== "boolean") continue;
          if (typeof initVal === "string" && typeof nextVal !== "string") continue;
          safeMerged[key] = nextVal;
        }
        return safeMerged as T;
      }
      if (Array.isArray(initialValue) && !Array.isArray(parsed)) {
        return initialValue;
      }
      if (typeof initialValue === "number" && (typeof parsed !== "number" || !Number.isFinite(parsed))) {
        return initialValue;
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

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Browser-local persistence hook for zero-login free tools.
 * Debounces writes (250ms) and avoids re-persisting immediately after clear().
 */
export function useToolStorage<T>(
  storageKey: string,
  initialValue: T,
  sanitize?: (raw: unknown) => T,
) {
  const initialRef = useRef(initialValue);
  initialRef.current = initialValue;
  const skipNextPersistRef = useRef(false);
  const latestValueRef = useRef<T>(initialValue);
  const dirtyRef = useRef(false);

  const [value, setValue] = useState<T>(() => {
    if (typeof window === "undefined") return initialValue;
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (!raw) return initialValue;
      const parsed = JSON.parse(raw) as unknown;
      if (sanitize) return sanitize(parsed);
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

  latestValueRef.current = value;

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (skipNextPersistRef.current) {
      skipNextPersistRef.current = false;
      dirtyRef.current = false;
      return;
    }
    dirtyRef.current = true;
    const timer = window.setTimeout(() => {
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(value));
        dirtyRef.current = false;
      } catch {
        // Ignore storage quota or private-mode errors
      }
    }, 250);
    return () => {
      window.clearTimeout(timer);
    };
  }, [storageKey, value]);

  // Flush any pending debounced write on unmount / page hide so fast navigation doesn't lose edits.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const flush = () => {
      if (!dirtyRef.current || skipNextPersistRef.current) return;
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(latestValueRef.current));
        dirtyRef.current = false;
      } catch {
        // Ignore
      }
    };
    window.addEventListener("pagehide", flush);
    return () => {
      window.removeEventListener("pagehide", flush);
      flush();
    };
  }, [storageKey]);

  const clear = useCallback(() => {
    dirtyRef.current = false;
    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem(storageKey);
      } catch {
        // Ignore
      }
    }
    setValue((prev) => {
      if (Object.is(prev, initialRef.current)) {
        skipNextPersistRef.current = false;
        return prev;
      }
      skipNextPersistRef.current = true;
      return initialRef.current;
    });
  }, [storageKey]);

  return [value, setValue, clear] as const;
}

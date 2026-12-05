import { useCallback, useEffect, useState } from "react";

/**
 * Browser-local persistence hook for zero-login free tools.
 * Safe during SSR/prerender; never transmits user data to any server.
 */
export function useToolStorage<T>(storageKey: string, initialValue: T) {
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
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(value));
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [storageKey, value]);

  const clear = useCallback(() => {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem(storageKey);
      } catch {
        // Ignore
      }
    }
    setValue(initialValue);
  }, [initialValue, storageKey]);

  return [value, setValue, clear] as const;
}

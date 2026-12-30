import { useEffect, useState, type InputHTMLAttributes } from "react";
import { Input } from "@/components/ui/input";

type ToolNumberInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "value" | "onChange"
> & {
  value: number;
  onValueChange: (next: number) => void;
  min?: number;
  max?: number;
  integer?: boolean;
  emptyFallback?: number;
};

/**
 * Frictionless numeric input for ZAFTYS zero-login calculators.
 * Keeps a string draft while focused so users can backspace to empty or type
 * decimals like "0.65" without sticky-0 or mid-keystroke conversion traps.
 * Blurs on mousewheel to prevent accidental rate/weight mutation while scrolling.
 */
export function ToolNumberInput({
  value,
  onValueChange,
  min,
  max,
  integer = false,
  emptyFallback = 0,
  className = "",
  onFocus,
  onBlur,
  onWheel,
  ...rest
}: ToolNumberInputProps) {
  const formatProp = (n: number) => (Number.isFinite(n) ? String(n) : "");
  const [focused, setFocused] = useState(false);
  const [draft, setDraft] = useState<string>(() => formatProp(value));

  useEffect(() => {
    if (!focused) {
      setDraft(formatProp(value));
    }
  }, [value, focused]);

  const clampValue = (n: number) => {
    let v = integer ? Math.round(n) : n;
    if (typeof min === "number" && v < min) v = min;
    if (typeof max === "number" && v > max) v = max;
    return v;
  };

  const draftParsed = draft.trim() === "" ? NaN : Number(draft);
  const isOutOfBounds =
    focused &&
    Number.isFinite(draftParsed) &&
    ((typeof min === "number" && draftParsed < min) ||
      (typeof max === "number" && draftParsed > max));
  const clampedTitle = isOutOfBounds
    ? `Will clamp to ${clampValue(draftParsed)} (range${min !== undefined ? ` min ${min}` : ""}${max !== undefined ? ` max ${max}` : ""})`
    : rest.title;

  return (
    <Input
      {...rest}
      type="text"
      inputMode={integer ? "numeric" : "decimal"}
      value={focused ? draft : formatProp(value)}
      aria-invalid={isOutOfBounds || rest["aria-invalid"]}
      title={clampedTitle}
      className={`${className}${isOutOfBounds ? " ring-1 ring-amber-400/80" : ""}`}
      onFocus={(e) => {
        setFocused(true);
        setDraft(formatProp(value));
        onFocus?.(e);
      }}
      onChange={(e) => {
        // Strip thousands commas, currency symbols, and whitespace so pasted values like "₹ 54,000" or "$1,500.00" work smoothly
        let raw = e.target.value.replace(/[,$₹€£\s]/g, "");
        if (integer && /^-?\d+\.0+$/.test(raw)) {
          raw = raw.split(".")[0];
        }
        // Allow empty, minus sign (if min allows), digits, and single decimal point
        const allowNeg = typeof min !== "number" || min < 0;
        const pattern = integer
          ? allowNeg
            ? /^-?\d*$/
            : /^\d*$/
          : allowNeg
            ? /^-?\d*\.?\d*$/
            : /^\d*\.?\d*$/;
        if (!pattern.test(raw)) return;
        setDraft(raw);
        if (raw === "" || raw === "-" || raw === "." || raw === "-.") {
          return;
        }
        const parsed = Number(raw);
        if (Number.isFinite(parsed)) {
          // Avoid mid-keystroke min-clamping spikes while typing multi-digit numbers (e.g. "7" on the way to "75" when min=50)
          if (typeof min === "number" && parsed < min) {
            return;
          }
          onValueChange(clampValue(parsed));
        }
      }}
      onBlur={(e) => {
        setFocused(false);
        const parsed = Number(draft);
        const finalVal =
          draft.trim() === "" || !Number.isFinite(parsed)
            ? clampValue(emptyFallback)
            : clampValue(parsed);
        onValueChange(finalVal);
        setDraft(formatProp(finalVal));
        onBlur?.(e);
      }}
      onWheel={(e) => {
        e.currentTarget.blur();
        onWheel?.(e);
      }}
    />
  );
}

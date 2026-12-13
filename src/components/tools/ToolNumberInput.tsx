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

  return (
    <Input
      {...rest}
      type="text"
      inputMode={integer ? "numeric" : "decimal"}
      value={focused ? draft : formatProp(value)}
      className={className}
      onFocus={(e) => {
        setFocused(true);
        setDraft(formatProp(value));
        onFocus?.(e);
      }}
      onChange={(e) => {
        const raw = e.target.value;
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
          onValueChange(clampValue(emptyFallback));
          return;
        }
        const parsed = Number(raw);
        if (Number.isFinite(parsed)) {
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

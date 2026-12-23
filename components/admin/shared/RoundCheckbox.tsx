"use client";

import { Check } from "lucide-react";

interface RoundCheckboxProps {
  checked: boolean;
  onChange: () => void;
  ariaLabel: string;
}

export function RoundCheckbox({
  checked,
  onChange,
  ariaLabel,
}: RoundCheckboxProps) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={onChange}
      className={`flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded-full transition ${
        checked
          ? "bg-[#0015ff] text-white"
          : "bg-[#1a1a22] text-transparent hover:bg-[#242430]"
      }`}
    >
      <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
    </button>
  );
}

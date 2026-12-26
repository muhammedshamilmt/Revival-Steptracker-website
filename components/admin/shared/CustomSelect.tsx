"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, ChevronsUpDown } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
}

interface CustomSelectProps {
  id?: string;
  ariaLabel: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  size?: "sm" | "md" | "lg";
  rounded?: "xl" | "full";
  iconVariant?: "chevron" | "chevrons";
  leftIcon?: ReactNode;
  className?: string;
  buttonClassName?: string;
}

export function CustomSelect({
  id,
  ariaLabel,
  value,
  onChange,
  options,
  size = "md",
  rounded = "xl",
  iconVariant = "chevron",
  leftIcon,
  className = "",
  buttonClassName = "",
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const Icon = iconVariant === "chevrons" ? ChevronsUpDown : ChevronDown;

  const selectedOption =
    options.find((opt) => opt.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const sizeClasses =
    size === "sm"
      ? "py-1.5 pr-7 text-xs"
      : size === "lg"
        ? "py-3 pr-9 text-sm"
        : "py-2 pr-8 text-xs";

  const paddingLeft = leftIcon
    ? "pl-8"
    : size === "sm"
      ? "pl-3"
      : size === "lg"
        ? "pl-4"
        : "pl-3.5";

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        id={id}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex w-full cursor-pointer items-center justify-between gap-2 bg-[#16161c] text-left font-medium text-zinc-200 transition hover:bg-[#1c1d24] focus:outline-none ${
          rounded === "full" ? "rounded-full" : "rounded-xl"
        } ${sizeClasses} ${paddingLeft} ${buttonClassName}`}
      >
        {leftIcon && (
          <span className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-zinc-400">
            {leftIcon}
          </span>
        )}
        <span className="truncate">{selectedOption?.label ?? value}</span>
        <Icon
          className={`pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400 transition-transform duration-200 ${
            open && iconVariant === "chevron" ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={ariaLabel}
          className="absolute left-0 z-50 mt-1.5 max-h-60 w-full min-w-[140px] overflow-y-auto rounded-2xl bg-[#121218] p-1.5 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.95)]"
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors ${
                  isSelected
                    ? "bg-[#1c1d24] text-white"
                    : "text-zinc-300 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {isSelected && (
                  <Check
                    className="h-3.5 w-3.5 shrink-0 text-white"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

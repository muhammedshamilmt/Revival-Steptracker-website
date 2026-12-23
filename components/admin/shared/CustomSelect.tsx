"use client";

import type { ReactNode } from "react";
import { ChevronDown, ChevronsUpDown } from "lucide-react";

export interface SelectOption {
 value: string;
 label: string;
}

interface CustomSelectProps {
 ariaLabel: string;
 value: string;
 onChange: (value: string) => void;
 options: SelectOption[];
 size?: "sm" | "md";
 rounded?: "xl" | "full";
 iconVariant?: "chevron" | "chevrons";
 leftIcon?: ReactNode;
 className?: string;
}

export function CustomSelect({
 ariaLabel,
 value,
 onChange,
 options,
 size = "md",
 rounded = "xl",
 iconVariant = "chevron",
 leftIcon,
 className = "",
}: CustomSelectProps) {
 const Icon = iconVariant === "chevrons" ? ChevronsUpDown : ChevronDown;

 return (
 <div className={`relative ${className}`}>
 {leftIcon && (
 <span className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2">
 {leftIcon}
 </span>
 )}
 <select
 aria-label={ariaLabel}
 value={value}
 onChange={(e) => onChange(e.target.value)}
 className={`w-full cursor-pointer appearance-none bg-[#16161c] text-xs font-medium text-zinc-200 transition focus:outline-none ${
 rounded === "full" ? "rounded-full" : "rounded-xl"
 } ${size === "sm" ? "py-1.5 pr-7" : "py-2 pr-8"} ${
 leftIcon ? "pl-8" : size === "sm" ? "pl-3" : "pl-3.5"
 }`}
 >
 {options.map((opt) => (
 <option key={opt.value} value={opt.value}>
 {opt.label}
 </option>
 ))}
 </select>
 <Icon
 className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400"
 aria-hidden="true"
 />
 </div>
 );
}

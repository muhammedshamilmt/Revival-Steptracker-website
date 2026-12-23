"use client";

import React, { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";

interface AdminModalProps {
 open: boolean;
 onClose: () => void;
 title: string;
 subtitle?: string;
 size?: "md" | "lg";
 children: React.ReactNode;
}

export function AdminModal({
 open,
 onClose,
 title,
 subtitle,
 size = "md",
 children,
}: AdminModalProps) {
 const dialogRef = useRef<HTMLDialogElement>(null);
 const titleId = useId();
 const pressedOutsideRef = useRef(false);

 useEffect(() => {
 const dialog = dialogRef.current;
 if (!dialog) return;

 if (open && !dialog.open) {
 dialog.showModal();
 } else if (!open && dialog.open) {
 dialog.close();
 }
 }, [open]);

 // Safari fallback for light dismiss when closedby="any" is unsupported
 useEffect(() => {
 const dialog = dialogRef.current;
 if (!dialog) return;
 if ("closedBy" in HTMLDialogElement.prototype) return;

 const isOutside = (e: PointerEvent) => {
 const r = dialog.getBoundingClientRect();
 return (
 e.clientX < r.left ||
 e.clientX > r.right ||
 e.clientY < r.top ||
 e.clientY > r.bottom
 );
 };

 const handleDown = (e: PointerEvent) => {
 pressedOutsideRef.current = isOutside(e);
 };

 const handleUp = (e: PointerEvent) => {
 if (pressedOutsideRef.current && isOutside(e)) {
 dialog.close();
 }
 pressedOutsideRef.current = false;
 };

 dialog.addEventListener("pointerdown", handleDown);
 dialog.addEventListener("pointerup", handleUp);
 return () => {
 dialog.removeEventListener("pointerdown", handleDown);
 dialog.removeEventListener("pointerup", handleUp);
 };
 }, []);

 return (
 <dialog
 ref={dialogRef}
 aria-labelledby={titleId}
 {...({ closedby: "any" } as Record<string, string>)}
 onClose={() => {
 if (dialogRef.current) {
 dialogRef.current.returnValue = "";
 }
 onClose();
 }}
 className={`m-auto overflow-visible rounded-[24px] bg-[#101013] p-6 text-white shadow-[0_24px_80px_rgba(0,0,0,0.85)] backdrop:bg-black/75 backdrop:backdrop-blur-xs ${
 size === "lg" ? "w-[min(94vw,44rem)]" : "w-[min(92vw,30rem)]"
 }`}
 >
 <div className="flex items-start justify-between gap-4 pb-4">
 <div>
 <h2 id={titleId} className="font-display text-lg font-medium text-white">
 {title}
 </h2>
 {subtitle && (
 <p className="mt-0.5 text-xs text-zinc-400">{subtitle}</p>
 )}
 </div>
 <button
 type="button"
 onClick={onClose}
 aria-label="Close modal"
 className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/[0.06] text-zinc-400 transition hover:bg-white/[0.12] hover:text-white"
 >
 <X className="h-4 w-4" aria-hidden="true" />
 </button>
 </div>
 <div className="mt-5">{children}</div>
 </dialog>
 );
}
